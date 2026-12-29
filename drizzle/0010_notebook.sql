ALTER TYPE "public"."item_type" ADD VALUE 'notebook';--> statement-breakpoint
CREATE TABLE "notebook_marks" (
	"user_id" uuid NOT NULL,
	"day_id" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "notebook_marks_user_id_day_id_pk" PRIMARY KEY("user_id","day_id")
);
--> statement-breakpoint
ALTER TABLE "notebook_marks" ADD CONSTRAINT "notebook_marks_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "notebook_marks" ADD CONSTRAINT "notebook_marks_day_id_days_id_fk" FOREIGN KEY ("day_id") REFERENCES "public"."days"("id") ON DELETE cascade ON UPDATE no action;