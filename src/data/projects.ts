import type { Lang, LocalizedText } from "../i18n/config";

export const projectCategories = ["game", "software", "web"] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export const categoryLabels: Record<ProjectCategory, LocalizedText> = {
  game: { en: "Game development", fr: "Jeu vidéo" },
  software: { en: "Software", fr: "Logiciel" },
  web: { en: "Web", fr: "Web" },
};

/** Says who built a project: alone, or with how many people in all. */
export function teamLabel(team: number, lang: Lang): string {
  if (team === 1) return { en: "Solo project", fr: "Projet solo" }[lang];
  return { en: `Team of ${team}`, fr: `Équipe de ${team}` }[lang];
}
