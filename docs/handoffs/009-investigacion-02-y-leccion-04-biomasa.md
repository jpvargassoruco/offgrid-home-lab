# Handoff 009 — Investigación 02 (Cohete vs TLUD + Precios Bolivia), DIY Leñero Seco y Lección 04

- **Fecha:** 2026-12-29
- **Rama:** `main`
- **Fase activa:** Fase 1 — Cocción sin gas (GLP) en el Llano boliviano
- **Issues trabajados:** `#3` (resuelto y cerrado) + avance directo del Curso 01 (**4 de 6 lecciones publicadas**)

---

## 1. Resumen ejecutivo (qué se logró)

- **Investigación 02 (`src/content/docs/research/02-estufa-cohete-vs-tlud.mdx`):**
  - Comparativa técnica en **10 criterios reales** (humo con vecinos, alimentación continua vs por tandas, tolerancia a humedad, hervido de 2 L, biocarbón, durabilidad y costo DIY).
  - **Levantamiento de precios de referencia fechados (Dic 2026) en Bs y USD** para materiales en ferreterías y barracas de Bolivia (adobito vs refractario, latas/acero TLUD, termómetro digital, leñero y herramientas).
  - Veredicto práctico y estrategia escalonada para patios urbanos/periurbanos del Llano boliviano.
- **6.ª Guía DIY 100% Offline (`src/content/docs/compendium/diy-lenero-seco-tropical.mdx`):**
  - Plano SVG acotado (`wood-shed-diy` en `DiyBlueprints.astro`) de **Leñero Seco Tropical Compacto (`120 × 60 × 140 cm`, `< 180 Bs`)** con capacidad para `180–220 kg` de ramas secas (`< 20%` humedad), piso elevado `20 cm`, alero `25 cm`, ventilación cruzada y rotación Lote A / Lote B.
- **Lección 04 completa (`src/content/docs/courses/cooking-offgrid/04-estufas-cohete-tlud-lluvias.mdx`):**
  - Estándar Nivel 0 + DIY + 100% Offline + Imprimible: física de la combustión limpia vs fogón abierto, impacto real de la humedad de la madera (`< 20%` y regla del "¡CRAC!"), asistente interactivo Cohete vs TLUD + calculadora de reserva seca para lluvias (`BiomassStovePlanner.astro`), cosecha segura de biocarbón, protocolo contra **Monóxido de Carbono (CO)** y práctica **`LAB-003`**.
- **Visuales y Glosario:**
  - `src/components/diagrams/BiomassPhysicsDiagrams.astro` (2 SVGs offline: `clean-vs-smoky` y `moisture-impact`).
  - `src/data/glossary.json` ampliado de **37 a 42 términos** (+5 términos de combustión, CO, poder calorífico y leñero).
- **Compendio ampliado (`src/data/compendium.json`):** de 19 a **23 recursos** (**9 `✅ Disponible Offline (Local)`** + **14 `🌐 Enlace externo (Internet)`** verificados HTTP 200 con `npm run check:links`, sumando Appropedia Biochar y Firewood).

---

## 2. Archivos creados y modificados

- `src/content/docs/research/02-estufa-cohete-vs-tlud.mdx` *(nuevo)*
- `src/content/docs/compendium/diy-lenero-seco-tropical.mdx` *(nuevo)*
- `src/content/docs/courses/cooking-offgrid/04-estufas-cohete-tlud-lluvias.mdx` *(nuevo)*
- `src/components/diagrams/BiomassPhysicsDiagrams.astro` *(nuevo)*
- `src/components/BiomassStovePlanner.astro` *(nuevo)*
- `src/components/diagrams/DiyBlueprints.astro` *(añadido `wood-shed-diy`)*
- `src/data/glossary.json` *(42 términos)*
- `src/data/compendium.json` *(23 recursos verificados: 9 offline locales + 14 externos HTTP 200)*
- `src/content/docs/courses/cooking-offgrid/index.mdx`, `03-cocinas-hornos-solares-llano.mdx`, `src/content/docs/en/courses/cooking-offgrid/index.mdx`
- `ROADMAP.md`, `src/content/docs/roadmap.md` y `SESSION_STATE.md`

---

## 3. Estado de verificación

- [x] `npm run check:compendium` (23 recursos válidos)
- [x] `npm run check:links` (14/14 enlaces externos HTTP 200)
- [x] `npm run build` exitoso con Node 24 (39 páginas generadas e indexadas con Pagefind)
- [x] Commit vinculado (`Closes #3`) publicado en `main`
