# Handoff 008 — Curso 01, Lección 03: Cocinas y Hornos Solares + Guía DIY CooKit (< 30 Bs)

- **Fecha:** 2026-12-29
- **Rama:** `main`
- **Fase activa:** Fase 1 — Cocción sin gas (GLP) en el Llano boliviano
- **Issues trabajados:** `#6` (resuelto y cerrado)

---

## 1. Resumen ejecutivo (qué se logró)

- Se redactó y publicó la **Lección 03 completa** (`src/content/docs/courses/cooking-offgrid/03-cocinas-hornos-solares-llano.mdx`) bajo el estándar **Nivel 0 + DIY + 100% Offline + Imprimible para Biblioteca**:
  - Comparativa técnica y de costos de los **3 tipos de cocina solar** (Panel CooKit `95–125 °C`, Horno de Doble Caja `110–150 °C` y Parabólica `180–260 °C`).
  - **Geometría solar práctica para latitudes tropicales de Bolivia (`11°–18° S`):** cómo cambia la orientación del sol entre época seca (Norte `49°–56°`) y verano (cenit / Sur `78°–90°`), más las dos reglas de campo de 3 segundos (*regla de la sombra* para radiación directa vs difusa y *regla del brillo* para ajustar el reflector).
  - Ciencia de materiales locales en ferretería/vidriería de Bolivia (olla negra mate delgada, vidrio 4 mm vs bolsa de hornear/bol Pyrex, prohibición de plastoformo en cámara caliente, curado seguro de pintura de alta temperatura).
  - Tabla de tiempos y recetas sin quemar alimentos, **pasteurización solar de agua (`65 °C` con WAPI o termómetro)**, **Combo Ganador: Horno Solar + Olla Bruja** (cena caliente con 0 gas) y protocolo de laboratorio **`LAB-004`**.
- Se creó la **5.ª Guía DIY 100% Offline del Compendio**: **Cocina Solar de Panel CooKit (`< 30 Bs`)** (`src/content/docs/compendium/diy-cocina-solar-cookit.mdx`), con patrón SVG acotado de corte y doblez en un solo cartón de `90 × 120 cm` (`DiyBlueprints.astro` → `cookit-panel-diy`), e incorporada en `src/data/compendium.json` (**19 recursos totales: 7 offline locales + 12 externos verificados**).
- Se crearon **2 diagramas técnicos SVG solares** (`src/components/diagrams/SolarCookingDiagrams.astro`) y el **Simulador Interactivo Offline `SolarCookerPlanner.astro`** (cálculo astronómico real de altura solar/reflector por ciudad boliviana y mes + planificador de recetas anti-nubes).
- Se amplió el **Glosario Técnico A–Z** (`src/data/glossary.json`) de **31 a 37 términos** (+6 términos solares).
- Se activó la Lección 03 en `CourseProgress`, sílabos ES/EN, enlace desde Lección 02 y `ROADMAP.md`.

---

## 2. Archivos creados y modificados

- `src/content/docs/courses/cooking-offgrid/03-cocinas-hornos-solares-llano.mdx` *(nuevo)*
- `src/content/docs/compendium/diy-cocina-solar-cookit.mdx` *(nuevo)*
- `src/components/diagrams/SolarCookingDiagrams.astro` *(nuevo)*
- `src/components/SolarCookerPlanner.astro` *(nuevo)*
- `src/components/diagrams/DiyBlueprints.astro` *(añadido `cookit-panel-diy`)*
- `src/data/glossary.json` *(+6 términos: CooKit, parabólica, altura solar 11°–18° S, radiación directa/difusa, bolsa de hornear, WAPI)*
- `src/data/compendium.json` *(añadido `local-diy-cocina-solar-cookit` — 7 recursos offline locales)*
- `src/content/docs/courses/cooking-offgrid/index.mdx` *(Lección 03 habilitada en `CourseProgress`)*
- `src/content/docs/courses/cooking-offgrid/02-olla-bruja-retencion-termica.mdx` *(enlace directo a Lección 03)*
- `src/content/docs/en/courses/cooking-offgrid/index.mdx`, `src/content/docs/compendium/diy-estufa-cohete-ladrillo.mdx`, `src/content/docs/compendium/diy-estufa-tlud-latas.mdx`
- `ROADMAP.md`, `src/content/docs/roadmap.md` y `SESSION_STATE.md`

---

## 3. Estado de verificación

- [x] `npm run check:compendium` (19 recursos válidos)
- [x] `npm run build` exitoso con Node 24 (33 páginas generadas e indexadas con Pagefind)
- [x] Commit vinculado (`Closes #6`) publicado en `main`
