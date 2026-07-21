ALTER TABLE "students" ADD COLUMN "google_id" text NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "picture" text;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "spi" real NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "cpi" real NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "semester" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "branch" text NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "updated_at" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ADD CONSTRAINT "students_google_id_unique" UNIQUE("google_id");