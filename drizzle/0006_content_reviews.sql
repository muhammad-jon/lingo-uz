CREATE TYPE "public"."review_status" AS ENUM('ok', 'error');--> statement-breakpoint
CREATE TABLE "content_reviews" (
	"key" text PRIMARY KEY NOT NULL,
	"day_slug" text NOT NULL,
	"status" "review_status" NOT NULL,
	"note" text DEFAULT '' NOT NULL,
	"content" jsonb NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
