# QUINTIN-Killian.github.io

My personal portfolio, live at **[quintin-killian.github.io](https://quintin-killian.github.io)**.

It introduces who I am, lists the skills I work with and links to every project I have published.

## Stack

- [Astro](https://astro.build) — static output, zero JavaScript shipped unless a page needs it
- TypeScript in strict mode
- [Tailwind CSS](https://tailwindcss.com) for styling, with the design tokens declared in
  `src/styles/global.css`
- Content collections for the biography, the FAQ and the projects, validated at build time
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
├── content/           Markdown content
│   ├── bio/           One file per biography paragraph
│   ├── faq/           One file per question
│   └── projects/      One file per project
├── data/              Site metadata, navigation, skills and social links
├── layouts/           The shared page shell
├── pages/             One file per route
└── styles/            Design tokens and shared component classes
```

## Adding content

Every piece of content is a Markdown file with typed frontmatter, so the build fails if something
is missing. To add a project, drop a file in `src/content/projects/`:

```markdown
---
name: My project
order: 1
repository: https://github.com/QUINTIN-Killian/my-project
demo: https://example.com # optional
stack:
  - C++
screenshots:
  - ../../assets/projects/my-project-1.png # optional
---

What the project does, in a sentence or two.
```

`order` decides where the card appears on the projects page. Biography paragraphs and FAQ entries
work the same way, in `src/content/bio/` and `src/content/faq/`.
