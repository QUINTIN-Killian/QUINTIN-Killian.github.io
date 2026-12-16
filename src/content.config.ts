import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

import { projectCategories } from "./data/projects";

/** Text repeated in every language. Keep the keys in sync with `Lang`. */
const localizedText = z.object({
  en: z.string(),
  fr: z.string(),
});

/** A list of items repeated in every language. Keep the keys in sync with `Lang`. */
const localizedList = z.object({
  en: z.array(z.string()).nonempty(),
  fr: z.array(z.string()).nonempty(),
});

/** Paragraphs of the biography, one folder per language. */
const bio = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/bio" }),
  schema: z.object({
    order: z.number().int().positive(),
  }),
});

/** Questions and answers of the about page FAQ, one folder per language. */
const faq = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/faq" }),
  schema: z.object({
    question: z.string(),
    order: z.number().int().positive(),
  }),
});

/** Projects listed on the projects page, most relevant first. */
const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number().int().positive(),
      category: z.enum(projectCategories),
      /** Number of people who built the project, 1 for a solo project. */
      team: z.number().int().positive(),
      /** Keeps the project in the repository but out of every page. */
      hidden: z.boolean().default(false),
      /** Left out when the repository is private. */
      repository: z.url().optional(),
      /** Playable or browsable build, when there is one. */
      demo: z.url().optional(),
      stack: z.array(z.string()).nonempty(),
      description: localizedText,
      /** What I did on the project, one point per item. */
      contributions: localizedList,
      screenshots: z.array(image()).default([]),
    }),
});

export const collections = { bio, faq, projects };
