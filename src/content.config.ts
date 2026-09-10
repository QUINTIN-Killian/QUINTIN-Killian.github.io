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

export const collections = { bio, faq };
