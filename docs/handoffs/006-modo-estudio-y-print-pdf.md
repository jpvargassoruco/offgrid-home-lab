# Handoff 006 — Modo Estudio (Columnas Laterales Colapsables) y Tablas PDF sin Palabras Cortadas

- **Fecha:** 2026-12-29
- **Rama:** `main`
- **Fase activa:** Plataforma UX & Biblioteca PDF
- **Issues trabajados:** `#10` (abierto y resuelto)

---

## 1. Resumen ejecutivo (qué se logró)

- Se implementó una barra flotante discreta de **Modo Estudio** en escritorio (`>= 50rem`, esquina inferior derecha) que permite colapsar a demanda:
  - **Menú izquierdo** (`◧ Ocultar/Mostrar menú`)
  - **Índice derecho "En esta página"** (`◨ Ocultar/Mostrar índice`)
  - **Ambos en 1 clic** (`⤢ Modo Estudio` / atajo `Alt+S`), expandiendo el contenido hasta `84rem` (`1344px`) con persistencia inmediata en `localStorage` antes del primer pintado (cero parpadeo).
- Se identificó y corrigió la causa raíz de las palabras partidas en el PDF (`Tecnolo-gía`, `Tiemp-o`, `Cost-o`): el `print.css` interno de Starlight (cargado después de `<Head />`) aplica `overflow-wrap: anywhere` a todas las celdas y elementos hijos de tabla. Se sobrescribió con `!important` en `src/styles/print.css` (`overflow-wrap: normal`, `word-break: normal`, `font-size: 8.6pt`, `padding: 4pt 5.5pt`, márgenes `@page 1cm 1.1cm`).
- Se refinaron los encabezados de tabla en pantalla (`word-break: keep-all; overflow-wrap: normal`) para evitar quiebres bruscos de palabras.

---

## 2. Archivos modificados

- `astro.config.mjs` — lógica de Modo Estudio persistente en `localStorage`, atajo `Alt+S` y montaje automático en páginas con sidebar/TOC.
- `src/styles/custom.css` — reglas `[data-hide-left="true"]`, `[data-hide-right="true"]`, barra flotante `.study-toolbar` y tablas desktop más limpias.
- `src/styles/print.css` — sobrescritura estricta del `overflow-wrap: anywhere` de Starlight y tipografía de manual impreso (`8.6pt`).
- `SESSION_STATE.md`.

---

## 3. Estado de verificación

- [x] `npm run check:compendium` (18 recursos válidos)
- [x] `npm run build` exitoso con Node 24 (27 páginas)
- [x] Commit vinculado (`Closes #10`) publicado en `main`
