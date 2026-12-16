import type { ImageMetadata } from "astro";

import type { LocalizedText } from "../i18n/config";

import antigravity from "../assets/logos/antigravity.png";
import bash from "../assets/logos/bash.png";
import c from "../assets/logos/c.png";
import claude from "../assets/logos/claude.svg";
import cpp from "../assets/logos/cpp.png";
import csharp from "../assets/logos/csharp.png";
import css from "../assets/logos/css.png";
import django from "../assets/logos/django.png";
import docker from "../assets/logos/docker.webp";
import express from "../assets/logos/express.png";
import git from "../assets/logos/git.png";
import github from "../assets/logos/github.png";
import godot from "../assets/logos/godot.png";
import haskell from "../assets/logos/haskell.png";
import html from "../assets/logos/html.png";
import javascript from "../assets/logos/javascript.png";
import lua from "../assets/logos/lua.webp";
import postgresql from "../assets/logos/postgresql.webp";
import python from "../assets/logos/python.png";
import raylib from "../assets/logos/raylib.png";
import react from "../assets/logos/react.png";
import redis from "../assets/logos/redis.webp";
import rust from "../assets/logos/rust.png";
import sdl2 from "../assets/logos/sdl2.gif";
// CSFML is the C binding of SFML and shares its mark.
import sfml from "../assets/logos/sfml.jpeg";
import slint from "../assets/logos/slint.png";
import sql from "../assets/logos/sql.png";
import sqlite from "../assets/logos/sqlite.webp";
import tailwindcss from "../assets/logos/tailwindcss.png";
import trello from "../assets/logos/trello.png";
import typescript from "../assets/logos/typescript.png";
import unity from "../assets/logos/unity.png";

export interface Skill {
  name: string;
  /** Drop a logo in `src/assets/logos/` and import it here to replace the mark. */
  logo?: ImageMetadata;
  /** Two or three characters shown instead of a logo. Defaults to the first two of the name. */
  mark?: string;
  /**
   * Backing the logo needs to stay readable: `dark` for marks drawn in white,
   * `light` for marks that ship their own opaque white background.
   */
  backdrop?: "dark" | "light";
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
      { name: "Rust", logo: rust, backdrop: "dark" },
      { name: "Python", logo: python },
      { name: "Lua", logo: lua, backdrop: "light" },
      { name: "Bash", logo: bash, backdrop: "dark" },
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
      { name: "SFML", logo: sfml, backdrop: "light" },
      { name: "CSFML", logo: sfml, backdrop: "light" },
      { name: "SDL2", logo: sdl2, backdrop: "light" },
      { name: "raylib", logo: raylib, backdrop: "light" },
      { name: "ncurses", mark: "nc" },
      { name: "Slint", logo: slint, backdrop: "light" },
      { name: "Django", logo: django },
      { name: "Express", logo: express, backdrop: "light" },
      { name: "React", logo: react },
      { name: "Tailwind CSS", logo: tailwindcss, backdrop: "light" },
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
      { name: "Docker", logo: docker },
      { name: "PostgreSQL", logo: postgresql },
      { name: "SQLite", logo: sqlite },
      { name: "Redis", logo: redis },
      { name: "GitHub", logo: github, backdrop: "dark" },
      { name: "Trello", logo: trello },
    ],
  },
  {
    title: { en: "AI tools", fr: "Outils IA" },
    skills: [
      { name: "Claude Code", logo: claude },
      { name: "Antigravity CLI", logo: antigravity },
    ],
  },
];

export interface SpokenLanguage {
  name: LocalizedText;
  level: LocalizedText;
}

export const spokenLanguages: SpokenLanguage[] = [
  {
    name: { en: "French", fr: "Français" },
    level: { en: "Native", fr: "Langue maternelle" },
  },
  {
    name: { en: "English", fr: "Anglais" },
    level: { en: "B2 (TOEIC 855)", fr: "B2 (TOEIC 855)" },
  },
  {
    name: { en: "Spanish", fr: "Espagnol" },
    level: { en: "B1", fr: "B1" },
  },
  {
    name: { en: "Korean", fr: "Coréen" },
    level: { en: "A1/A2", fr: "A1/A2" },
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
