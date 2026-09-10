export const projectCategories = ["game", "software", "web"] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export const categoryLabels: Record<ProjectCategory, string> = {
  game: "Game development",
  software: "Software",
  web: "Web",
};
