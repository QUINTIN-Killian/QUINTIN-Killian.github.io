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
    "nav.home.aria": "Killian QUINTIN, home",

    "action.skipToContent": "Skip to content",
    "action.switchTheme": "Switch colour theme",
    "action.switchLanguage": "Change language",

    "home.welcome": "Welcome to the portfolio of",
    "home.lead": "Get to know me better and discover my passions, my achievements and much more.",
    "home.browseProjects": "Browse my projects",
    "home.getInTouch": "Get in touch",
    "home.summary":
      "I am a software development student at EPITECH Lyon, spending my fourth year at Keimyung University in South Korea. I mainly develop in C, C++, C#, Rust and Python, build games with Unity and Godot, and want to work in the video game industry.",
    "home.featured": "Featured projects",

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
    "skills.languages": "Languages",
    "skills.softSkills": "Soft skills",

    "projects.title": "My projects",
    "projects.description":
      "Games, engines, compilers and system tools built by Killian QUINTIN in C, C++, Rust, Haskell, Godot, Unity and more.",
    "projects.lead":
      "A selection of the most relevant projects I have built so far. Every card links straight to its repository, unless the code is private.",
    "projects.filterAria": "Filter the projects by category",
    "projects.filterAll": "All",
    "projects.repository": "Repository",
    "projects.privateRepository": "Private repository",
    "projects.playIt": "Play it",
    "projects.screenshot": "screenshot",
    "projects.contributions": "What I did",
    "projects.more": "More projects on my GitHub",

    "contact.title": "Get in touch",
    "contact.description": "Get in touch with Killian QUINTIN on GitHub, LinkedIn or by email.",
    "contact.lead":
      "Want to reach out about a project, an internship or just to talk shop? Pick whichever of these works best for you.",

    "notFound.title": "This page does not exist",
    "notFound.description": "This page does not exist.",
    "notFound.lead": "The link you followed is broken, or the page has moved somewhere else.",
    "notFound.back": "Back to the home page",

    "llms.link": "Plain-text version for LLMs",
    "llms.source": "Source",
    "llms.category": "Category",
    "llms.stack": "Stack",
  },
  fr: {
    "site.role": "Développeur logiciel",
    "site.description":
      "Portfolio de Killian QUINTIN, étudiant en développement logiciel à EPITECH Lyon : biographie, compétences et projets en C, C++, Python, Haskell et développement de jeux vidéo.",

    "nav.main": "Principale",
    "nav.home": "Accueil",
    "nav.about": "À propos",
    "nav.skills": "Compétences",
    "nav.projects": "Projets",
    "nav.contact": "Contact",
    "nav.biography": "Biographie",
    "nav.faq": "FAQ",
    "nav.openMenu": "Ouvrir le menu",
    "nav.home.aria": "Killian QUINTIN, accueil",

    "action.skipToContent": "Aller au contenu",
    "action.switchTheme": "Changer de thème",
    "action.switchLanguage": "Changer de langue",

    "home.welcome": "Bienvenue sur le portfolio de",
    "home.lead":
      "Apprenez à mieux me connaître et découvrez mes passions, mes réalisations et bien d'autres choses encore.",
    "home.browseProjects": "Voir mes projets",
    "home.getInTouch": "Me contacter",
    "home.summary":
      "Je suis étudiant en développement logiciel à EPITECH Lyon et je passe ma quatrième année à l'université Keimyung, en Corée du Sud. Je développe principalement en C, C++, C#, Rust et Python, je crée des jeux avec Unity et Godot, et je veux travailler dans l'industrie du jeu vidéo.",
    "home.featured": "Projets phares",

    "about.title": "À propos",
    "about.role": "Étudiant en développement logiciel à EPITECH Lyon",
    "about.description":
      "Qui est Killian QUINTIN : biographie, parcours et une FAQ sur ce qui l'anime.",
    "about.biography": "Biographie",
    "about.faq": "FAQ",
    "about.faqLead": "Apprenez à mieux me connaître à travers les questions suivantes.",

    "skills.title": "Mes compétences",
    "skills.description":
      "Langages de programmation, librairies, moteurs de jeu, outils et savoir-être de Killian QUINTIN.",
    "skills.lead":
      "Découvrez les compétences que j'ai développées au fil des années, des langages que j'écris tous les jours aux outils et aux habitudes qui m'accompagnent.",
    "skills.languages": "Langues",
    "skills.softSkills": "Savoir-être",

    "projects.title": "Mes projets",
    "projects.description":
      "Jeux, moteurs, compilateurs et outils système réalisés par Killian QUINTIN en C, C++, Rust, Haskell, Godot, Unity et plus encore.",
    "projects.lead":
      "Une sélection des projets les plus pertinents que j'ai réalisés jusqu'ici. Chaque carte renvoie directement vers son dépôt, sauf quand le code est privé.",
    "projects.filterAria": "Filtrer les projets par catégorie",
    "projects.filterAll": "Tous",
    "projects.repository": "Dépôt",
    "projects.privateRepository": "Dépôt privé",
    "projects.playIt": "Y jouer",
    "projects.screenshot": "capture d'écran",
    "projects.contributions": "Ce que j'ai fait",
    "projects.more": "Plus de projets sur mon GitHub",

    "contact.title": "Me contacter",
    "contact.description": "Contactez Killian QUINTIN sur GitHub, LinkedIn ou par e-mail.",
    "contact.lead":
      "Envie d'échanger autour d'un projet, d'un stage ou simplement de discuter technique ? Choisissez le moyen qui vous convient le mieux.",

    "notFound.title": "Cette page n'existe pas",
    "notFound.description": "Cette page n'existe pas.",
    "notFound.lead": "Le lien que vous avez suivi est cassé, ou la page a été déplacée ailleurs.",
    "notFound.back": "Retour à l'accueil",

    "llms.link": "Version texte pour les LLM",
    "llms.source": "Source",
    "llms.category": "Catégorie",
    "llms.stack": "Technologies",
  },
} satisfies Record<Lang, Record<string, string>>;

export type UIKey = keyof (typeof ui)["en"];

/** Returns the lookup function for one language. */
export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key];
}
