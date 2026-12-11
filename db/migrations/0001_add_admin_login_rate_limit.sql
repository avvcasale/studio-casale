CREATE TABLE "admin_login_attempts" (
	"key_hash" varchar(64) PRIMARY KEY NOT NULL,
	"attempts" integer DEFAULT 0 NOT NULL,
	"window_started_at" timestamp with time zone DEFAULT now() NOT NULL,
	"blocked_until" timestamp with time zone,
	"expires_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE INDEX "sentenze_date_created_at_idx" ON "sentenze" USING btree ("date" DESC NULLS LAST,"created_at" DESC NULLS LAST);