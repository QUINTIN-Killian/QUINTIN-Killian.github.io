---
name: my_navy
order: 21
category: game
team: 1
hidden: true
repository: https://github.com/QUINTIN-Killian/my_navy
stack:
  - C
  - Signals
description:
  en: >-
    A C project that uses UNIX signals to play a game of battleship between two terminals.
  fr: >-
    Un projet C qui utilise les signaux UNIX pour jouer une bataille navale entre deux
    terminaux.
contributions:
  en:
    - Encoded coordinates, hits and misses as sequences of SIGUSR1 and SIGUSR2 signals.
    - Synchronised the two terminals through a handshake between their processes.
    - Tracked both 10x10 grids and displayed them in the terminal.
  fr:
    - Coordonnées, touches et ratés encodés en suites de signaux SIGUSR1 et SIGUSR2.
    - Synchronisation des deux terminaux par une poignée de main entre leurs processus.
    - Suivi des deux grilles de 10x10 et affichage dans le terminal.
screenshots: []
---
