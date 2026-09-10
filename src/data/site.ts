import { localePath, type Lang } from "../i18n/config";
import { useTranslations } from "../i18n/ui";

export const site = {
  name: "Killian QUINTIN",
  url: "https://quintin-killian.github.io",
  startYear: 2024,
} as const;

/** Routes of the site, without their locale prefix. */
export const routes = {
  home: "/",
  about: "/about/",
  skills: "/skills/",
  projects: "/projects/",
  contact: "/contact/",
} as const;

export interface NavLink {
  label: string;
  href: string;
}

export interface NavItem extends NavLink {
  /** Anchors of the target page, surfaced as a dropdown on wide screens. */
  sections?: NavLink[];
}

export function getNavigation(lang: Lang): NavItem[] {
  const t = useTranslations(lang);
  const about = localePath(lang, routes.about);

  return [
    { label: t("nav.home"), href: localePath(lang, routes.home) },
    {
      label: t("nav.about"),
      href: about,
      sections: [
        { label: t("nav.biography"), href: `${about}#bio` },
        { label: t("nav.faq"), href: `${about}#faq` },
      ],
    },
    { label: t("nav.skills"), href: localePath(lang, routes.skills) },
    { label: t("nav.projects"), href: localePath(lang, routes.projects) },
    { label: t("nav.contact"), href: localePath(lang, routes.contact) },
  ];
}

/** Compares two paths while ignoring a trailing slash and any anchor. */
export function isCurrentPath(pathname: string, href: string): boolean {
  const normalize = (value: string) => value.split("#")[0]!.replace(/\/+$/, "") || "/";
  return normalize(pathname) === normalize(href);
}
