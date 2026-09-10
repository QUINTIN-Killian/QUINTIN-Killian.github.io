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
    title: { en: "Programming languages", fr: "Langages de programmation" },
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
    title: { en: "Libraries and frameworks", fr: "Librairies et frameworks" },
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
    title: { en: "Game engines", fr: "Moteurs de jeu" },
    skills: [
      { name: "Godot", logo: godot },
      { name: "Unity", logo: unity },
    ],
  },
  {
    title: { en: "Tools", fr: "Outils" },
    skills: [
      { name: "Git", logo: git },
      { name: "GitHub", logo: github, plate: true },
      { name: "Trello", logo: trello },
    ],
  },
  {
    title: { en: "LLMs", fr: "LLMs" },
    skills: [
      { name: "Claude", mark: "Cl" },
      { name: "Gemini", mark: "Gm" },
    ],
  },
];

export const softSkills: LocalizedText[] = [
  { en: "Communication", fr: "Communication" },
  { en: "Teamwork", fr: "Travail en équipe" },
  { en: "Time management", fr: "Gestion du temps" },
  { en: "Project management", fr: "Gestion de projets" },
  { en: "Working under pressure", fr: "Gestion de la pression" },
  { en: "Open-mindedness", fr: "Ouverture d'esprit" },
  { en: "Leadership", fr: "Leadership" },
  { en: "Empathy", fr: "Empathie" },
  { en: "Creativity", fr: "Créativité" },
  { en: "Decision-making", fr: "Prise de décision" },
  { en: "Curiosity", fr: "Curiosité" },
  { en: "Organisation", fr: "Organisation" },
  { en: "Perseverance", fr: "Persévérance" },
  { en: "Autonomy", fr: "Autonomie" },
  { en: "Team spirit", fr: "Esprit d'équipe" },
  { en: "Rigour", fr: "Rigueur" },
  { en: "Analysis", fr: "Analyse" },
  { en: "Synthesis", fr: "Synthèse" },
  { en: "Determination", fr: "Détermination" },
];
