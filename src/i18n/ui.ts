import type { Lang } from "./config";

const ui = {
  en: {
    "site.role": "Software developer",
    "site.description":
      "Portfolio of Killian QUINTIN, software development student at EPITECH Lyon: biography, skills and projects in C, C++, Python, Haskell and game development.",

    "nav.main": "Main",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.biography": "Biography",
    "nav.faq": "FAQ",
    "nav.openMenu": "Open the menu",
    "nav.home.aria": "Killian QUINTIN — home",

    "action.skipToContent": "Skip to content",
    "action.switchTheme": "Switch colour theme",
    "action.switchLanguage": "Change language",

    "home.welcome": "Welcome to the portfolio of",
    "home.lead": "Get to know me better and discover my passions, my achievements and much more.",
    "home.browseProjects": "Browse my projects",
    "home.getInTouch": "Get in touch",

    "about.title": "About",
    "about.role": "Software development student at EPITECH Lyon",
    "about.description":
      "Who Killian QUINTIN is: biography, background, and a FAQ about what drives him.",
    "about.biography": "Biography",
    "about.faq": "FAQ",
    "about.faqLead": "Get to know me better through the following questions.",

    "skills.title": "My skills",
    "skills.description":
      "Programming languages, libraries, game engines, tools and soft skills of Killian QUINTIN.",
    "skills.lead":
      "Discover the skills I have developed over the years, from the languages I write every day to the tools and habits I work with.",
    "skills.softSkills": "Soft skills",

    "projects.title": "My projects",
    "projects.description":
      "Games, engines, compilers and system tools built by Killian QUINTIN in C, C++, Rust, Haskell, Godot and more.",
    "projects.lead":
      "A selection of the most relevant projects I have built so far. Every card links straight to its repository.",
    "projects.filterAria": "Filter the projects by category",
    "projects.filterAll": "All",
    "projects.repository": "Repository",
    "projects.playIt": "Play it",
    "projects.screenshot": "screenshot",

    "contact.title": "Get in touch",
    "contact.description": "Get in touch with Killian QUINTIN on GitHub, LinkedIn or by email.",
    "contact.lead":
      "Want to reach out about a project, an internship or just to talk shop? Pick whichever of these works best for you.",

    "notFound.title": "This page does not exist",
    "notFound.description": "This page does not exist.",
    "notFound.lead": "The link you followed is broken, or the page has moved somewhere else.",
    "notFound.back": "Back to the home page",
  },
} satisfies Record<Lang, Record<string, string>>;

export type UIKey = keyof (typeof ui)["en"];

/** Returns the lookup function for one language. */
export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key];
}
