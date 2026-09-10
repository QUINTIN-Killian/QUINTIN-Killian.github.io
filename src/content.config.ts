import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

import { projectCategories } from "./data/projects";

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

/** Projects listed on the projects page, most relevant first. */
const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number().int().positive(),
      category: z.enum(projectCategories),
      repository: z.url(),
      /** Playable or browsable build, when there is one. */
      demo: z.url().optional(),
      stack: z.array(z.string()).nonempty(),
      screenshots: z.array(image()).default([]),
    }),
});

export const collections = { bio, faq, projects };
