import type { LocalizedText } from "../i18n/config";

export const projectCategories = ["game", "software", "web"] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export const categoryLabels: Record<ProjectCategory, LocalizedText> = {
  game: { en: "Game development" },
  software: { en: "Software" },
  web: { en: "Web" },
};
