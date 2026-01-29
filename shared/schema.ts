import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const siteContent = pgTable("site_content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sectionKey: text("section_key").notNull().unique(),
  content: jsonb("content").notNull(),
});

export const insertSiteContentSchema = createInsertSchema(siteContent).omit({
  id: true,
});

export type InsertSiteContent = z.infer<typeof insertSiteContentSchema>;
export type SiteContent = typeof siteContent.$inferSelect;

export const contentSchema = z.object({
  hero: z.object({
    title1: z.string(),
    title2: z.string(),
    subtitle: z.string(),
    buttonReserve: z.string(),
    buttonOnline: z.string(),
  }),
  services: z.object({
    title: z.string(),
    subtitle: z.string(),
    items: z.array(z.object({
      title: z.string(),
      description: z.string(),
      image: z.string().optional(),
    })),
  }),
  reservation: z.object({
    title: z.string(),
    subtitle: z.string(),
    description: z.string(),
    buttonIos: z.string(),
    buttonAndroid: z.string(),
    appStoreUrl: z.string(),
    playStoreUrl: z.string(),
    features: z.array(z.object({
      title: z.string(),
      description: z.string(),
    })),
    steps: z.array(z.string()),
  }),
  online: z.object({
    title: z.string(),
    subtitle: z.string(),
    featuredTitle: z.string(),
    classPreviews: z.array(z.object({
      title: z.string(),
      duration: z.string(),
      level: z.string(),
      isLocked: z.boolean(),
    })),
    patreonTitle: z.string(),
    patreonDescription: z.string(),
    patreonPrice: z.string(),
    patreonButton: z.string(),
    patreonUrl: z.string(),
    patreonFeatures: z.array(z.string()),
    freeTitle: z.string(),
    freeDescription: z.string(),
    freeButton: z.string(),
    freeUrl: z.string(),
  }),
  about: z.object({
    title: z.string(),
    paragraphs: z.array(z.string()),
    communityCount: z.string(),
    communityLabel: z.string(),
    image: z.string().optional(),
    values: z.array(z.object({
      title: z.string(),
      description: z.string(),
    })),
  }),
  contact: z.object({
    instagram: z.string(),
    instagramUrl: z.string(),
    email: z.string(),
    location: z.string(),
    copyright: z.string(),
  }),
});

export type ContentData = z.infer<typeof contentSchema>;
