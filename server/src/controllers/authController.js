import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { db } from "../config/db.js";
import { students } from "../db/schema.js";
import { eq } from "drizzle-orm";
import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export async function googleAuth(req, res) {
  try {
    const { credential } = req.body;

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    const existing = await db
      .select()
      .from(students)
      .where(eq(students.googleId, payload.sub));

    // Existing user
    if (existing.length > 0) {
      const token = jwt.sign(
        {
          studentId: existing[0].id,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "30d",
        }
      );

      return res.json({
        success: true,
        newUser: false,
        token,
        student: existing[0],
      });
    }

    // New Google user
    const token = jwt.sign(
      {
        googleId: payload.sub,
        email: payload.email,
        picture: payload.picture,
        name: payload.name,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "30d",
      }
    );

    return res.json({
      success: true,
      newUser: true,
      token,
      user: {
        googleId: payload.sub,
        email: payload.email,
        picture: payload.picture,
        name: payload.name,
      },
    });

  } catch (err) {
    console.error(err);

    return res.status(401).json({
      success: false,
      message: "Invalid Google token",
    });
  }
}

export async function getMe(req, res) {
  try {
    const decoded = req.user;
    console.log(decoded);

    // Email user
    if (decoded.studentId) {
      const student = await db
        .select()
        .from(students)
        .where(eq(students.id, decoded.studentId));

      if (student.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Student not found",
        });
      }

      const s = student[0];

      const profileComplete =
        s.name &&
        s.enrollment &&
        s.spi !== null &&
        s.cpi !== null;

      return res.json({
        success: true,
        newUser: !profileComplete,
        student: s,
      });
    }

    // Google user
    if (decoded.googleId) {
      const student = await db
        .select()
        .from(students)
        .where(eq(students.googleId, decoded.googleId));

      if (student.length > 0) {
        return res.json({
          success: true,
          newUser: false,
          student: student[0],
        });
      }

      return res.json({
        success: true,
        newUser: true,
        user: {
          googleId: decoded.googleId,
          email: decoded.email,
          picture: decoded.picture,
          name: decoded.name,
        },
      });
    }

    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });

  } catch (err) {
    console.error(err);

    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
}

export async function emailAuth(req, res) {
  try {
    const { email, password } = req.body;

    const existing = await db
      .select()
      .from(students)
      .where(eq(students.email, email));

    // Existing user
    if (existing.length > 0) {
      const student = existing[0];

      // Google-only account
      if (!student.password) {
        return res.status(400).json({
          success: false,
          message: "This account uses Google Sign-In.",
        });
      }

      const valid = await bcrypt.compare(password, student.password);

      if (!valid) {
        return res.status(401).json({
          success: false,
          message: "Incorrect password.",
        });
      }

      const token = jwt.sign(
        { studentId: student.id },
        process.env.JWT_SECRET,
        { expiresIn: "30d" }
      );

      const profileComplete =
        student.name &&
        student.enrollment &&
        student.spi !== null &&
        student.cpi !== null;

      return res.json({
        success: true,
        newUser: !profileComplete,
        token,
        student,
      });
    }

    // New user
    const hashedPassword = await bcrypt.hash(password, 10);

    const created = await db
      .insert(students)
      .values({
        email,
        password: hashedPassword,
      })
      .returning();

    const token = jwt.sign(
      { studentId: created[0].id },
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );

    return res.status(201).json({
      success: true,
      newUser: true,
      token,
      student: created[0],
    });

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Authentication failed.",
    });
  }
}