import {
  pgTable,
  serial,
  text,
  real,
  integer,
  timestamp,
} from "drizzle-orm/pg-core";

export const students = pgTable("students", {
  id: serial("id").primaryKey(),

  // Google
  googleId: text("google_id").unique(),
  email: text("email").unique().notNull(),
  picture: text("picture"),
  
  password: text("password"),

  // User onboarding
  name: text("name"),
enrollment: text("enrollment").unique(),

spi: real("spi"),
cpi: real("cpi"),

semester: integer("semester"),
branch: text("branch"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
