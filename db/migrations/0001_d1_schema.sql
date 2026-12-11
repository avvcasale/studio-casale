CREATE TABLE `admin_login_attempts` (
  `key_hash` text PRIMARY KEY NOT NULL,
  `attempts` integer DEFAULT 0 NOT NULL,
  `window_started_at` integer NOT NULL,
  `blocked_until` integer,
  `expires_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `admin_login_attempts_expires_at_idx`
  ON `admin_login_attempts` (`expires_at`);
--> statement-breakpoint
CREATE TABLE `admins` (
  `id` text PRIMARY KEY NOT NULL,
  `name` text NOT NULL,
  `email` text NOT NULL,
  `password_hash` text NOT NULL,
  `role` text DEFAULT 'admin' NOT NULL CHECK (`role` = 'admin'),
  `created_at` integer NOT NULL,
  `updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `admins_email_unique` ON `admins` (`email`);
--> statement-breakpoint
CREATE TABLE `sentenze` (
  `id` text PRIMARY KEY NOT NULL,
  `title` text NOT NULL,
  `slug` text NOT NULL,
  `referendum` text NOT NULL,
  `category` text NOT NULL,
  `date` text NOT NULL,
  `highlight` text NOT NULL,
  `comment` text NOT NULL CHECK (json_valid(`comment`)),
  `created_at` integer NOT NULL,
  `updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `sentenze_slug_unique` ON `sentenze` (`slug`);
--> statement-breakpoint
CREATE INDEX `sentenze_date_created_at_idx`
  ON `sentenze` ("date" desc, "created_at" desc);
