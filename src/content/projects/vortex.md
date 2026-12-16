---
name: Vortex
order: 1
category: software
team: 4
stack:
  - Rust
  - Slint
  - llama.cpp
  - Embeddings
  - SQLite
  - Tantivy
description:
  en: >-
    Vortex is a B2B file explorer, currently in development, that brings local storage and cloud
    accounts together in a single tree, then adds semantic search and classification suggestions on
    top. Everything runs on the workstation, so no document content ever leaves it. Version 1.0 is
    due in June 2027.
  fr: >-
    Vortex est un explorateur de fichiers B2B, actuellement en cours de développement, qui réunit le
    stockage local et les comptes cloud dans une seule arborescence, puis y ajoute la recherche
    sémantique et des suggestions de classement. Tout s'exécute sur le poste de travail, donc aucun
    contenu de document n'en sort. La version 1.0 est attendue pour juin 2027.
contributions:
  en:
    - Built semantic search on quantized embeddings served by llama.cpp.
    - Indexed files with SQLite, Tantivy and sqlite-vec.
    - Kept the AI module optional, with a fallback on search by name and keyword.
    - Built the interface with Slint, compiled natively, in a multi-crate Rust workspace.
  fr:
    - Recherche sémantique sur des embeddings quantifiés servis par llama.cpp.
    - Indexation des fichiers avec SQLite, Tantivy et sqlite-vec.
    - Module d'IA optionnel, avec un repli sur la recherche par nom et par mot-clé.
    - Interface Slint compilée nativement, dans un workspace Rust multi-crates.
screenshots: []
---
