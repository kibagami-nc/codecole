package com.codecole.api.domain;

/** Stratégie de pratique du code côté front pour un langage / exercice. */
public enum PracticeMode {
    PYODIDE,       // exécution Python dans le navigateur (WASM)
    LIVE_PREVIEW,  // rendu HTML/CSS dans une iframe
    OUTPUT_CHECK   // comparaison de la sortie attendue (Java/C/PHP)
}
