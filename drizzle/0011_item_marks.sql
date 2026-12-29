ALTER TYPE "public"."item_type" ADD VALUE 'drill';--> statement-breakpoint
CREATE TABLE "item_marks" (
	"user_id" uuid NOT NULL,
	"day_id" uuid NOT NULL,
	"item" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "item_marks_user_id_day_id_item_pk" PRIMARY KEY("user_id","day_id","item")
);
--> statement-breakpoint
ALTER TABLE "item_marks" ADD CONSTRAINT "item_marks_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "item_marks" ADD CONSTRAINT "item_marks_day_id_days_id_fk" FOREIGN KEY ("day_id") REFERENCES "public"."days"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
INSERT INTO "item_marks" ("user_id", "day_id", "item", "created_at") SELECT m."user_id", m."day_id", 'notebook:' || i."title", m."created_at" FROM "notebook_marks" m JOIN "day_items" i ON i."day_id" = m."day_id" AND i."type"::text = 'notebook' ON CONFLICT DO NOTHING;
