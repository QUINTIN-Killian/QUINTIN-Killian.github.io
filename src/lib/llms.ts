import { getCollection } from "astro:content";

import { categoryLabels, teamLabel } from "../data/projects";
import { routes, site } from "../data/site";
import { skillGroups, softSkills, spokenLanguages } from "../data/skills";
import { socials } from "../data/socials";
import { languageCodes, localePath, type Lang } from "../i18n/config";
import { useTranslations } from "../i18n/ui";
import { getProjects } from "./projects";

/** Route of the plain-text version of the whole site, without its locale prefix. */
export const llmsFullRoute = "/llms-full.txt";

const absolute = (path: string) => new URL(path, site.url).href;

/** Joins the raw Markdown of a collection entry into one paragraph per line. */
const unwrap = (markdown: string) =>
  markdown
    .trim()
    .split(/\n{2,}/)
    .map((block) => block.replace(/\n(?![-*] |\d+\. )\s*/g, " "))
    .join("\n\n");

/** Text served at `/llms.txt`: a short summary and an index of the site. */
export function buildLlmsIndex(): string {
  const t = useTranslations("en");
  const pages: [string, string][] = [
    [t("nav.about"), routes.about],
    [t("nav.skills"), routes.skills],
    [t("nav.projects"), routes.projects],
    [t("nav.contact"), routes.contact],
  ];

  return [
    `# ${site.name}`,
    `> ${t("home.summary")}`,
    "## Full content",
    languageCodes
      .map(
        (lang) =>
          `- [${lang === "en" ? "English" : "French"}](${absolute(localePath(lang, llmsFullRoute))}): the whole portfolio as a single Markdown file`,
      )
      .join("\n"),
    "## Pages",
    pages.map(([label, path]) => `- [${label}](${absolute(path)})`).join("\n"),
  ].join("\n\n");
}

/** Text served at `/llms-full.txt`: every page of the site as Markdown. */
export async function buildLlmsFull(lang: Lang): Promise<string> {
  const t = useTranslations(lang);
  /** French typography puts a space before a colon. */
  const colon = lang === "fr" ? " : " : ": ";
  const inLang = ({ id }: { id: string }) => id.startsWith(`${lang}/`);

  const bio = (await getCollection("bio", inLang)).sort((a, b) => a.data.order - b.data.order);
  const faq = (await getCollection("faq", inLang)).sort((a, b) => a.data.order - b.data.order);
  const projects = await getProjects();

  const sections = [
    `# ${site.name}`,
    `> ${t("home.summary")}`,
    `${t("llms.source")}${colon}${absolute(localePath(lang, routes.home))}`,

    `## ${t("about.biography")}`,
    bio.map((entry) => unwrap(entry.body ?? "")).join("\n\n"),

    `## ${t("about.faq")}`,
    faq.map((entry) => `### ${entry.data.question}\n\n${unwrap(entry.body ?? "")}`).join("\n\n"),

    `## ${t("nav.skills")}`,
    skillGroups
      .map((group) => `- ${group.title[lang]}${colon}${group.skills.map((s) => s.name).join(", ")}`)
      .join("\n"),
    `### ${t("skills.languages")}`,
    spokenLanguages
      .map((language) => `- ${language.name[lang]}${colon}${language.level[lang]}`)
      .join("\n"),
    `### ${t("skills.softSkills")}`,
    softSkills.map((skill) => skill[lang]).join(", "),

    `## ${t("nav.projects")}`,
    projects
      .map((project) => {
        const details = [
          `- ${t("llms.category")}${colon}${categoryLabels[project.category][lang]}`,
          `- ${teamLabel(project.team, lang)}`,
          `- ${t("llms.stack")}${colon}${project.stack.join(", ")}`,
          `- ${t("projects.repository")}${colon}${project.repository ?? t("projects.privateRepository")}`,
        ];
        if (project.demo) details.push(`- ${t("projects.playIt")}${colon}${project.demo}`);
        const contributions = project.contributions[lang].map((item) => `- ${item}`).join("\n");
        return [
          `### ${project.name}`,
          project.description[lang].trim(),
          `${t("projects.contributions")}${colon.trimEnd()}\n\n${contributions}`,
          details.join("\n"),
        ].join("\n\n");
      })
      .join("\n\n"),

    `## ${t("nav.contact")}`,
    socials
      .map((social) => `- ${social.name[lang]}${colon}${social.href.replace(/^mailto:/, "")}`)
      .join("\n"),
  ];

  return `${sections.join("\n\n")}\n`;
}

export const textResponse = (body: string) =>
  new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
