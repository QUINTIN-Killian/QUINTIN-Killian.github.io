import type { IconName } from "../components/icons";
import type { LocalizedText } from "../i18n/config";

export interface Social {
  /** Platform name, used as the card title. */
  name: LocalizedText;
  /** Handle or address shown underneath. */
  handle: string;
  href: string;
  icon: IconName;
}

export const socials: Social[] = [
  {
    name: { en: "GitHub", fr: "GitHub" },
    handle: "@QUINTIN-Killian",
    href: "https://github.com/QUINTIN-Killian",
    icon: "github",
  },
  {
    name: { en: "LinkedIn", fr: "LinkedIn" },
    handle: "Killian QUINTIN",
    href: "https://www.linkedin.com/in/killian-quintin-85b6aa2a8",
    icon: "linkedin",
  },
  {
    name: { en: "Email", fr: "E-mail" },
    handle: "killian.quintin@epitech.eu",
    href: "mailto:killian.quintin@epitech.eu",
    icon: "mail",
  },
];
