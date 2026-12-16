import { getCollection } from "astro:content";

/** Projects in the order the projects page lists them, most relevant first. */
export async function getProjects() {
  return (await getCollection("projects"))
    .map((entry) => entry.data)
    .sort((a, b) => a.order - b.order);
}
