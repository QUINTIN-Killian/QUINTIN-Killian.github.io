import { getCollection } from "astro:content";

/**
 * Projects shown on the site, most relevant first. Hidden projects are left
 * out everywhere, so they never reach a page or the plain-text version.
 */
export async function getProjects() {
  return (await getCollection("projects", ({ data }) => !data.hidden))
    .map((entry) => entry.data)
    .sort((a, b) => a.order - b.order);
}
