ALTER TYPE "public"."item_type" ADD VALUE 'words';--> statement-breakpoint
ALTER TYPE "public"."item_type" ADD VALUE 'dialog';--> statement-breakpoint
ALTER TABLE "day_items" ADD COLUMN "core" boolean DEFAULT false NOT NULL;