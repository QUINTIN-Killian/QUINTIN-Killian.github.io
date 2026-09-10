export const languages = {
  en: { label: "English", short: "EN" },
  fr: { label: "Français", short: "FR" },
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "en";

export const languageCodes = Object.keys(languages) as Lang[];

/** A piece of text that exists in every language the site is served in. */
export type LocalizedText = Record<Lang, string>;

/** Prefixes a route with its locale. The default locale stays at the root. */
export function localePath(lang: Lang, path: string): string {
  return lang === defaultLang ? path : `/${lang}${path}`;
}
