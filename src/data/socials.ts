import type { IconName } from "../components/icons";

export interface Social {
  /** Platform name, used as the card title. */
  name: string;
  /** Handle or address shown underneath. */
  handle: string;
  href: string;
  icon: IconName;
}

export const socials: Social[] = [
  {
    name: "GitHub",
    handle: "@QUINTIN-Killian",
    href: "https://github.com/QUINTIN-Killian",
    icon: "github",
  },
  {
    name: "LinkedIn",
    handle: "Killian QUINTIN",
    href: "https://www.linkedin.com/in/killian-quintin-85b6aa2a8",
    icon: "linkedin",
  },
  {
    name: "Email",
    handle: "killian.quintin@epitech.eu",
    href: "mailto:killian.quintin@epitech.eu",
    icon: "mail",
  },
];
