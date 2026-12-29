# Handoff 007 — Curso 01, Lección 02: Olla Bruja (Retención Térmica) y Seguridad Alimentaria

- **Fecha:** 2026-12-29
- **Rama:** `main`
- **Fase activa:** Fase 1 — Cocción sin gas (GLP) en el Llano boliviano
- **Issues trabajados:** `#1` (resuelto y cerrado)

---

## 1. Resumen ejecutivo (qué se logró)

- Se redactó y publicó la **Lección 02 completa** (`src/content/docs/courses/cooking-offgrid/02-olla-bruja-retencion-termica.mdx`) bajo el estándar **Nivel 0 + DIY + 100% Offline + Imprimible para Biblioteca**:
  - Explicación clara del principio térmico (por qué no hace falta fuego continuo y ventaja de ebullición a ~99 °C en la baja altitud del Llano boliviano).
  - Física básica de las **4 pérdidas de calor** (conducción, convección, radiación y evaporación/calor latente), más **aire atrapado** y **masa térmica**.
  - Comparativa real de **6 materiales aislantes locales (0–50 Bs en Bolivia)** y 3 formatos DIY (caja de cartón, conservadora vieja y bolsa textil).
  - Tabla de tiempos de hervor previo, ajuste de agua (-10% a -20%) y retención para **8 comidas frecuentes en Bolivia** (arroz, quinua, lentejas, frijol/poroto, sopas, yuca/papa, estofado y avena/api).
  - Protocolo estricto de **seguridad alimentaria (`> 65 °C`)**, curva de enfriamiento vs. zona de peligro (`5–60 °C`), protocolo de rescate/descarte y regla obligatoria contra la **fitohemaglutinina** en frijoles/porotos secos.
  - Práctica de laboratorio **`LAB-002`** integrada (prueba estándar con 2 L de agua a 1 h, 2 h y 3 h con umbrales de aprobación).
- Se crearon **2 diagramas técnicos SVG 100% offline** (`src/components/diagrams/HayboxPhysicsDiagrams.astro`):
  - `heat-loss`: las 4 fugas de calor vs. las 4 barreras de la Olla Bruja.
  - `cooling-curve`: curva de temperatura (0–4 h) frente a la Zona de Peligro Alimentario.
- Se creó el **Planificador Interactivo Offline de Olla Bruja** (`src/components/HayboxPlanner.astro`): calcula medidas exactas de la caja según diámetro/altura de la olla + aislante, y simula tiempos, temperatura final y semáforo de seguridad (`> 65 °C`).
- Se amplió el **Glosario Técnico A–Z** (`src/data/glossary.json`) de **24 a 31 términos** (+7 conceptos de física térmica y seguridad alimentaria).
- Se activó la Lección 02 en `CourseProgress` (`src/content/docs/courses/cooking-offgrid/index.mdx`), en el sílabo en inglés, en el enlace de cierre de la Lección 01 y en `ROADMAP.md`.

---

## 2. Archivos creados y modificados

- `src/content/docs/courses/cooking-offgrid/02-olla-bruja-retencion-termica.mdx` *(nuevo)*
- `src/components/diagrams/HayboxPhysicsDiagrams.astro` *(nuevo)*
- `src/components/HayboxPlanner.astro` *(nuevo)*
- `src/data/glossary.json` *(+7 términos: conducción, convección, radiación, evaporación/calor latente, masa térmica, aire atrapado, fitohemaglutinina)*
- `src/content/docs/courses/cooking-offgrid/index.mdx` *(Lección 02 habilitada en `CourseProgress`)*
- `src/content/docs/courses/cooking-offgrid/01-estrategia-hibrida-llano.mdx` *(enlace directo a Lección 02)*
- `src/content/docs/en/courses/cooking-offgrid/index.mdx` *(referencia a Lección 02 disponible en español)*
- `ROADMAP.md` y `src/content/docs/roadmap.md`
- `SESSION_STATE.md`

---

## 3. Estado de verificación

- [x] `npm run check:compendium` (18 recursos válidos)
- [x] `npm run build` exitoso con Node 24 (29 páginas generadas e indexadas con Pagefind)
- [x] Commit vinculado (`Closes #1`) publicado en `main`
