CREATE TYPE "public"."goal" AS ENUM('life', 'work');--> statement-breakpoint
ALTER TABLE "day_items" ADD COLUMN "goal" "goal";--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "goal" "goal" DEFAULT 'life' NOT NULL;