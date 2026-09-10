---
name: Arcade
order: 5
category: game
repository: https://github.com/QUINTIN-Killian/Arcade
stack:
  - C++
  - SFML
  - SDL2
  - ncurses
  - Shared libraries
screenshots:
  - ../../assets/projects/arcade-1.png
  - ../../assets/projects/arcade-2.png
  - ../../assets/projects/arcade-3.png
---

A C++ project that simulates an arcade machine. It ships two games, Minesweeper and Snake, and
defines a shared protocol so any game or graphics library can be plugged in and swapped at runtime.
