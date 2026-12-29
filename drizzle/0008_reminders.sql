ALTER TABLE "users" ADD COLUMN "reminder_hour" integer;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "reminded_on" date;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "reminder_misses" integer DEFAULT 0 NOT NULL;