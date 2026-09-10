import type { LocalizedText } from "../i18n/config";

export const projectCategories = ["game", "software", "web"] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export const categoryLabels: Record<ProjectCategory, LocalizedText> = {
  game: { en: "Game development", fr: "Jeu vidéo" },
  software: { en: "Software", fr: "Logiciel" },
  web: { en: "Web", fr: "Web" },
};
