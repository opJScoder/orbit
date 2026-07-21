ALTER TABLE "students" ALTER COLUMN "google_id" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ALTER COLUMN "name" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ALTER COLUMN "enrollment" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ALTER COLUMN "spi" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ALTER COLUMN "cpi" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ALTER COLUMN "semester" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ALTER COLUMN "branch" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "password" text;