import { db, schema } from "..";
import type { SeederDef } from "./_core/types.ts";

const profileData = {
  fullName: "Your Name",
  tagline: "Full-Stack Engineer · Open Source Enthusiast",
  bio: "I build fast, reliable web applications with a focus on developer experience and clean architecture. Passionate about TypeScript, distributed systems, and great UI.",
  email: "you@example.com",
  avatarUrl: null,
  githubUrl: "https://github.com/yourusername",
  linkedinUrl: "https://linkedin.com/in/yourusername",
  twitterUrl: null,
  resumeUrl: null,
};

export const profileSeeder: SeederDef = {
  name: "profile",
  groups: ["core"],
  strategy: "upsert",
  dependsOn: ["admin"],

  run: async () => {
    await db
      .insert(schema.profile)
      .values({ id: 1, ...profileData })
      .onConflictDoUpdate({
        target: schema.profile.id,
        set: profileData,
      });
  },
};
