CREATE TABLE `profile` (
	`id` integer PRIMARY KEY DEFAULT 1 UNIQUE,
	`full_name` text NOT NULL,
	`tagline` text NOT NULL,
	`bio` text NOT NULL,
	`avatar_url` text,
	`email` text NOT NULL,
	`github_url` text,
	`linkedin_url` text,
	`twitter_url` text,
	`resume_url` text
);
