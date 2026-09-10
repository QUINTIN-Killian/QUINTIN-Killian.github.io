export const site = {
  name: "Killian QUINTIN",
  role: "Software developer",
  url: "https://quintin-killian.github.io",
  description:
    "Portfolio of Killian QUINTIN, software development student at EPITECH Lyon: biography, skills and projects in C, C++, Python, Haskell and game development.",
  startYear: 2024,
} as const;

export interface NavLink {
  label: string;
  href: string;
}

export interface NavItem extends NavLink {
  /** Anchors of the target page, surfaced as a dropdown on wide screens. */
  sections?: NavLink[];
}

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about/",
    sections: [
      { label: "Biography", href: "/about/#bio" },
      { label: "FAQ", href: "/about/#faq" },
    ],
  },
  { label: "Skills", href: "/skills/" },
  { label: "Projects", href: "/projects/" },
  { label: "Contact", href: "/contact/" },
];

/** Compares two paths while ignoring a trailing slash. */
export function isCurrentPath(pathname: string, href: string): boolean {
  const normalize = (value: string) => value.replace(/\/+$/, "") || "/";
  return normalize(pathname) === normalize(href);
}
