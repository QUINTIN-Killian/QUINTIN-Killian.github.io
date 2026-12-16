---
name: my_sokoban
order: 15
category: game
team: 1
hidden: true
repository: https://github.com/QUINTIN-Killian/my_sokoban
stack:
  - C
  - ncurses
description:
  en: >-
    A video game written in C with the ncurses library, taken straight from the Japanese game
    Sokoban. The goal is to push crates onto marked spots without ever blocking them.
  fr: >-
    Un jeu vidéo écrit en C avec la librairie ncurses, directement tiré du jeu japonais Sokoban.
    L'objectif est de pousser des caisses sur des emplacements marqués sans jamais les bloquer.
contributions:
  en:
    - Rendered the map in the terminal with ncurses and handled keyboard input.
    - Implemented movement, crate pushing and collisions.
    - Detected the win, and the loss once every crate is stuck.
  fr:
    - Affichage de la carte dans le terminal avec ncurses et gestion du clavier.
    - Déplacements, poussée des caisses et collisions.
    - Détection de la victoire, et de la défaite quand toutes les caisses sont bloquées.
screenshots:
  - ../../assets/projects/my-sokoban-1.png
  - ../../assets/projects/my-sokoban-2.png
  - ../../assets/projects/my-sokoban-3.png
---
