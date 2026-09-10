# QUINTIN-Killian.github.io

My personal portfolio, live at **[quintin-killian.github.io](https://quintin-killian.github.io)**.

It introduces who I am, lists the skills I work with and links to every project I have published.
It is served in English and in French, on a dark theme with a light one a click away.

## Stack

- [Astro](https://astro.build) for static output, with no JavaScript shipped unless a page needs
  it
- TypeScript in strict mode
- [Tailwind CSS](https://tailwindcss.com) for styling, with the design tokens declared in
  `src/styles/global.css`
- Content collections for the biography, the FAQ and the projects, validated at build time
- English and French, with the French pages under `/fr/` and `hreflang` alternates on every page
- GitHub Actions, which builds the site and deploys it to GitHub Pages on every push to `main`

## Getting started

```sh
npm install
npm run dev      # http://localhost:4321
```

| Command                | What it does                           |
| ---------------------- | -------------------------------------- |
| `npm run dev`          | Start the dev server                   |
| `npm run build`        | Build the production site into `dist/` |
| `npm run preview`      | Serve the built site locally           |
| `npm run check`        | Type-check the project                 |
| `npm run format`       | Format every file with Prettier        |
| `npm run format:check` | Fail if a file is not formatted        |

## Project layout

```
src/
├── assets/            Images optimised at build time (profile picture, logos, screenshots)
├── components/        Header, footer, background, cards and icons
│   └── pages/         The body of each page, shared by both languages
├── content/           Markdown content
│   ├── bio/           One folder per language, one file per biography paragraph
│   ├── faq/           One folder per language, one file per question
│   └── projects/      One file per project, with a description in every language
├── data/              Site metadata, navigation, skills and social links
├── i18n/              Languages, route prefixes and the interface dictionary
├── layouts/           The shared page shell
├── lib/               Small helpers shared by the components
├── pages/             One thin file per route; `fr/` mirrors the root
└── styles/            Design tokens and shared component classes
```

## Adding a language

Add it to `languages` in `src/i18n/config.ts`; TypeScript then reports every string still missing,
in `src/i18n/ui.ts` and in the data files. Add the matching folder under `src/content/bio/` and
`src/content/faq/`, a `description` for each project, and a route file per page under
`src/pages/<code>/`.

## Adding content

Every piece of content is a Markdown file with typed frontmatter, so the build fails if something
is missing. To add a project, drop a file in `src/content/projects/`:

```markdown
---
name: My project
order: 1
category: software # game, software or web
repository: https://github.com/QUINTIN-Killian/my-project
demo: https://example.com # optional
stack:
  - C++
description:
  en: >-
    What the project does, in a sentence or two.
  fr: >-
    Ce que fait le projet, en une phrase ou deux.
screenshots:
  - ../../assets/projects/my-project-1.png # optional
---
```

`order` decides where the card appears on the projects page and `category` which filter it answers
to. Biography paragraphs and FAQ entries work the same way, in `src/content/bio/<language>/` and
`src/content/faq/<language>/`.
