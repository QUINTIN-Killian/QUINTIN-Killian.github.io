import type { ImageMetadata } from "astro";

import type { LocalizedText } from "../i18n/config";

import bash from "../assets/logos/bash.png";
import c from "../assets/logos/c.png";
import cpp from "../assets/logos/cpp.png";
import csharp from "../assets/logos/csharp.png";
import css from "../assets/logos/css.png";
import django from "../assets/logos/django.png";
import git from "../assets/logos/git.png";
import github from "../assets/logos/github.png";
import godot from "../assets/logos/godot.png";
import haskell from "../assets/logos/haskell.png";
import html from "../assets/logos/html.png";
import javascript from "../assets/logos/javascript.png";
import python from "../assets/logos/python.png";
import react from "../assets/logos/react.png";
import rust from "../assets/logos/rust.png";
import sql from "../assets/logos/sql.png";
import trello from "../assets/logos/trello.png";
import typescript from "../assets/logos/typescript.png";
import unity from "../assets/logos/unity.png";

export interface Skill {
  name: string;
  /** Drop a logo in `src/assets/logos/` and import it here to replace the mark. */
  logo?: ImageMetadata;
  /** Two or three characters shown instead of a logo. Defaults to the first two of the name. */
  mark?: string;
  /** Set for logos drawn in white, which need a dark plate behind them on the light theme. */
  plate?: boolean;
}

export interface SkillGroup {
  title: LocalizedText;
  /** Long groups take the full width of the grid instead of a single column. */
  wide?: boolean;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: { en: "Programming languages" },
    wide: true,
    skills: [
      { name: "C", logo: c },
      { name: "C++", logo: cpp },
      { name: "C#", logo: csharp },
      { name: "Rust", logo: rust, plate: true },
      { name: "Python", logo: python },
      { name: "Bash", logo: bash, plate: true },
      { name: "Haskell", logo: haskell },
      { name: "HTML", logo: html },
      { name: "CSS", logo: css },
      { name: "JavaScript", logo: javascript },
      { name: "TypeScript", logo: typescript },
      { name: "SQL", logo: sql },
    ],
  },
  {
    title: { en: "Libraries and frameworks" },
    wide: true,
    skills: [
      { name: "SFML", mark: "SF" },
      { name: "CSFML", mark: "CS" },
      { name: "SDL2", mark: "SDL" },
      { name: "raylib", mark: "ray" },
      { name: "ncurses", mark: "nc" },
      { name: "Slint", mark: "Sl" },
      { name: "Django", logo: django },
      { name: "React", logo: react },
    ],
  },
  {
    title: { en: "Game engines" },
    skills: [
      { name: "Godot", logo: godot },
      { name: "Unity", logo: unity },
    ],
  },
  {
    title: { en: "Tools" },
    skills: [
      { name: "Git", logo: git },
      { name: "GitHub", logo: github, plate: true },
      { name: "Trello", logo: trello },
    ],
  },
  {
    title: { en: "LLMs" },
    skills: [
      { name: "Claude", mark: "Cl" },
      { name: "Gemini", mark: "Gm" },
    ],
  },
];

export const softSkills: LocalizedText[] = [
  { en: "Communication" },
  { en: "Teamwork" },
  { en: "Time management" },
  { en: "Project management" },
  { en: "Working under pressure" },
  { en: "Open-mindedness" },
  { en: "Leadership" },
  { en: "Empathy" },
  { en: "Creativity" },
  { en: "Decision-making" },
  { en: "Curiosity" },
  { en: "Organisation" },
  { en: "Perseverance" },
  { en: "Autonomy" },
  { en: "Team spirit" },
  { en: "Rigour" },
  { en: "Analysis" },
  { en: "Synthesis" },
  { en: "Determination" },
];
