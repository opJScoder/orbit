import jwt from "jsonwebtoken";
import { db } from "../config/db.js";
import { students } from "../db/schema.js";
import { eq } from "drizzle-orm";

export async function getStudents(req, res) {
  try {
    const data = await db.select().from(students);

    res.json({
      success: true,
      students: data,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch students.",
    });
  }
}

export async function createStudent(req, res) {
  try {
    const decoded = req.user;

    // If user already has studentId in token (completed onboarding before)
    if (decoded.studentId) {
      const updated = await db
        .update(students)
        .set({
          name: req.body.name,
          enrollment: req.body.enrollment,
          spi: req.body.spi,
          cpi: req.body.cpi,
          semester: req.body.semester,
          branch: req.body.branch,
          updatedAt: new Date(),
        })
        .where(eq(students.id, decoded.studentId))
        .returning();

      return res.json({
        success: true,
        student: updated[0],
      });
    }


    // Google user: check if student already exists
    const existingStudent = await db
      .select()
      .from(students)
      .where(eq(students.email, decoded.email));


    // Existing Google user → update row
    if (existingStudent.length > 0) {

      const updated = await db
        .update(students)
        .set({
          name: req.body.name,
          enrollment: req.body.enrollment,
          spi: req.body.spi,
          cpi: req.body.cpi,
          semester: req.body.semester,
          branch: req.body.branch,
          updatedAt: new Date(),
        })
        .where(eq(students.email, decoded.email))
        .returning();


      const token = jwt.sign(
        {
          studentId: updated[0].id,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "30d",
        }
      );


      return res.json({
        success: true,
        student: updated[0],
        token,
      });
    }


    // New Google user → create row
    const created = await db
      .insert(students)
      .values({
        googleId: decoded.googleId,
        email: decoded.email,
        picture: decoded.picture,

        name: req.body.name,
        enrollment: req.body.enrollment,
        spi: req.body.spi,
        cpi: req.body.cpi,
        semester: req.body.semester,
        branch: req.body.branch,
      })
      .returning();


    const token = jwt.sign(
      {
        studentId: created[0].id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "30d",
      }
    );


    return res.status(201).json({
      success: true,
      student: created[0],
      token,
    });


  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}