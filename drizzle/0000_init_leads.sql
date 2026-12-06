CREATE TYPE "public"."contact_time" AS ENUM('morning', 'afternoon', 'evening', 'anytime');--> statement-breakpoint
CREATE TYPE "public"."lead_source" AS ENUM('hero', 'sell');--> statement-breakpoint
CREATE TYPE "public"."locale" AS ENUM('nl', 'en');--> statement-breakpoint
CREATE TYPE "public"."property_type" AS ENUM('single_family', 'apartment', 'apartment_building', 'portfolio', 'mixed_use', 'other');--> statement-breakpoint
CREATE TYPE "public"."tenants_in_place" AS ENUM('yes', 'no', 'partly');--> statement-breakpoint
CREATE TABLE "leads" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"locale" "locale" NOT NULL,
	"source" "lead_source" NOT NULL,
	"name" varchar(120) NOT NULL,
	"email" varchar(254),
	"phone" varchar(32),
	"postcode" varchar(10) NOT NULL,
	"city" varchar(100),
	"property_type" "property_type",
	"units" integer,
	"tenants_in_place" "tenants_in_place",
	"message" text,
	"contact_time" "contact_time",
	"consent_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "leads_email_or_phone" CHECK ("leads"."email" is not null or "leads"."phone" is not null),
	CONSTRAINT "leads_units_positive" CHECK ("leads"."units" is null or "leads"."units" > 0)
);
--> statement-breakpoint
CREATE INDEX "leads_created_at_idx" ON "leads" USING btree ("created_at" DESC NULLS LAST);