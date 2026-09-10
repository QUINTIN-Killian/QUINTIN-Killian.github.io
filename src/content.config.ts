import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/** Paragraphs of the biography shown on the about page. */
const bio = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/bio" }),
  schema: z.object({
    order: z.number().int().positive(),
  }),
});

/** Questions and answers of the about page FAQ. */
const faq = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/faq" }),
  schema: z.object({
    question: z.string(),
    order: z.number().int().positive(),
  }),
});

/** Projects listed on the projects page, newest and most relevant first. */
const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number().int().positive(),
      repository: z.string().url(),
      /** Playable or browsable build, when there is one. */
      demo: z.string().url().optional(),
      stack: z.array(z.string()).nonempty(),
      screenshots: z.array(image()).default([]),
    }),
});

export const collections = { bio, faq, projects };
