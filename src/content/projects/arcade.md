---
name: Arcade
order: 10
category: game
team: 3
repository: https://github.com/QUINTIN-Killian/Arcade
stack:
  - C++
  - SFML
  - SDL2
  - ncurses
  - Shared libraries
description:
  en: >-
    A C++ project that simulates an arcade machine. It ships two games, Minesweeper and Snake,
    and defines a shared protocol so any game or graphics library can be plugged in and swapped
    at runtime.
  fr: >-
    Un projet C++ qui simule une borne d'arcade. Il embarque deux jeux, le démineur et le snake,
    et définit un protocole commun permettant de brancher et d'échanger n'importe quel jeu ou
    librairie graphique à l'exécution.
contributions:
  en:
    - Defined a shared interface so games and graphics libraries load as shared libraries and swap at runtime.
    - Built the Minesweeper.
    - Integrated SFML as one of the interchangeable graphics libraries.
  fr:
    - Interface commune pour charger jeux et librairies graphiques en bibliothèques partagées, échangeables à l'exécution.
    - Développement du démineur.
    - Intégration de la SFML comme librairie graphique interchangeable.
screenshots:
  - ../../assets/projects/arcade-1.png
  - ../../assets/projects/arcade-2.png
  - ../../assets/projects/arcade-3.png
---
