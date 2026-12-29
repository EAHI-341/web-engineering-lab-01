CREATE TABLE "lost_items" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"location" text NOT NULL,
	"status" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "lost_items_status_check" CHECK ("lost_items"."status" IN ('Lost', 'Found'))
);
