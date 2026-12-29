# Handoff 002 — Cursos 100% Autocontenidos Offline, Glosario con Popups, Diagramas SVG y Biblioteca Imprimible

- **Fecha:** 2026-12-29
- **Rama:** `main`
- **Fase activa:** Fase 1 (Cocción sin Gas) — Mejora transversal de plataforma
- **Issues trabajados:** `#7` (abierto y resuelto)

---

## 1. Resumen ejecutivo (qué se logró)

- Se resolvió el hallazgo real del usuario durante el estudio del Curso 01: eliminar la necesidad de buscar términos técnicos en internet para que todo curso y compendio sea **100% autocontenido offline e imprimible para Biblioteca**.
- Se creó la base de datos central del glosario (`src/data/glossary.json`) con **19 términos** clave en Español e Inglés, cada uno con: definición en lenguaje simple, analogía cotidiana y nota práctica para el Llano boliviano.
- Se construyeron los componentes 100% offline: `<Term id="..." />` (popups accesibles con cierre por clic/Escape y reposicionamiento automático), `<LessonGlossary />` (colapsable en pantalla y auto-expandible al imprimir), `<PrintButton />` y `<GlossaryDirectory />` (páginas `/glossary/` y `/en/glossary/`).
- Se creó `src/styles/print.css` con reglas `@media print` limpias para guardar lecciones y el Glosario A–Z como PDF o imprimirlos en papel para Biblioteca física.
- Se crearon **4 diagramas técnicos vectoriales SVG locales** (`src/components/diagrams/CookingTechDiagrams.astro`): Olla Bruja, Horno Solar de Caja, Estufa Cohete vs Gasificadora TLUD y Biodigestor Tubular.
- Se actualizó la **Lección 01** y el sílabo del **Curso 01** al estándar Nivel 0, y se formalizó esta regla obligatoria en `AGENTS.md` y `docs/WORKFLOW.md`.

---

## 2. Archivos creados o modificados clave

- `src/data/glossary.json` — 19 términos estructurados (ES/EN, analogías, notas Bolivia).
- `src/styles/print.css` — estilos `@media print` para Biblioteca física/PDF.
- `src/components/Term.astro`, `LessonGlossary.astro`, `PrintButton.astro`, `GlossaryDirectory.astro` — arquitectura de glosario offline e impresión.
- `src/components/diagrams/CookingTechDiagrams.astro` — 4 diagramas SVG etiquetados.
- `src/content/docs/glossary/index.mdx` y `src/content/docs/en/glossary/index.mdx` — Glosario A–Z imprimible.
- `src/content/docs/courses/cooking-offgrid/01-estrategia-hibrida-llano.mdx` y `index.mdx` — migrados a Nivel 0 autocontenido.
- `astro.config.mjs`, `AGENTS.md`, `docs/WORKFLOW.md`, `SESSION_STATE.md`.

---

## 3. Decisiones tomadas (y por qué)

- **Decisión 1: Popups `<Term />` + Diagramas SVG locales en lugar de videos incrustados**
  - **Motivo:** YouTube se rompe sin internet y los videos pesados superan límites de Git; los SVGs pesan kilobytes, funcionan 100% offline y se imprimen nítidos.
- **Decisión 2: Doble formato (Interactivo en pantalla + Auto-expandible en `@media print`)**
  - **Motivo:** Permite estudiar ágilmente con popups en PC/celular y al mismo tiempo generar PDFs/hojas limpias para almacenar en Biblioteca física sin perder ninguna definición.

---

## 4. Estado de verificación

- [x] `npm run build` exitoso con Node 24
- [x] Commit vinculado (`Closes #7`) publicado en `main`
- [x] GitHub Pages actualizado automáticamente

---

## 5. Cómo retomar la próxima sesión

1. Abrir `/home/kali/personal_dev/offgrid-home-lab`.
2. Leer `SESSION_STATE.md` y revisar el backlog abierto (`#1`–`#6`).
3. **Primer paso sugerido:** Implementar el issue **#1** (*Lección 02: Olla Bruja — construcción DIY paso a paso con medidas, diagrama SVG de capas y tabla de seguridad alimentaria*) aplicando desde el inicio el estándar Nivel 0.

### Prompt sugerido para iniciar la siguiente sesión

> "Retomemos `offgrid-home-lab` leyendo `SESSION_STATE.md` y `docs/handoffs/002-autocontenido-glosario-imprimible.md`. Hoy trabajemos en el issue `#1` (Lección 02: Olla Bruja) aplicando el estándar Nivel 0 autocontenido con diagramas SVG, popups y versión imprimible."
