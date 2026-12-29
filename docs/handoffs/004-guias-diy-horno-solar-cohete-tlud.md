# Handoff 004 — Suite de 4 Guías DIY 100% Offline e Imprimibles (Fase 1 Cocción)

- **Fecha:** 2026-12-29
- **Rama:** `main`
- **Fase activa:** Fase 1 (Cocción sin Gas)
- **Issues avanzados:** `#3` (planos DIY Cohete + TLUD), `#6` (plano DIY Horno Solar de Caja)

---

## 1. Resumen ejecutivo (qué se logró)

- Se completó el paquete principal de **4 Guías DIY 100% offline e imprimibles** de la Fase 1 (Cocción sin Gas en el Llano boliviano), añadiendo hoy:
  1. **Horno Solar de Doble Caja (`< 250 Bs`)** — medidas exactas (`52×52×30 cm` exterior / `38×38×22 cm` interior), vidrio 4 mm, orientación solar en latitudes 11°–18° S, tabla de tiempos y pasteurización solar de agua (65 °C).
  2. **Estufa Cohete de 16 Ladrillos sin Soldadura (`< 150 Bs`)** — armado en 30 min, geometría `1:1:2.5`, vista en molinete capa por capa, prueba de hervido de 2 L y seguridad en pisos cerámicos/patio.
  3. **Estufa Gasificadora TLUD de Doble Lata (`< 120 Bs`)** — plano exacto de perforaciones (aire primario en fondo + corona secundaria superior), encendido *Top-Lit* casi sin humo para vecinos, diagnóstico de fallos y cosecha de biocarbón gratis.
- Se crearon **3 planos vectoriales SVG acotados** (`src/components/diagrams/DiyBlueprints.astro`) 100% offline e imprimibles.
- Se amplió el glosario central (`src/data/glossary.json`) de **19 a 24 términos** (`efecto-invernadero`, `mylar`, `pasteurizacion-solar`, `ladrillo-refractario`, `aire-primario-secundario`).
- Se registraron las 3 nuevas guías como **`✅ Disponible Offline (Local)`** en `src/data/compendium.json` (total: **6 recursos offline locales + 12 enlaces externos verificados HTTP 200**) y se enlazaron desde la tabla DIY de la Lección 01.

---

## 2. Archivos creados o modificados clave

- `src/components/diagrams/DiyBlueprints.astro` — 3 planos técnicos SVG acotados.
- `src/content/docs/compendium/diy-horno-solar-caja.mdx`
- `src/content/docs/compendium/diy-estufa-cohete-ladrillo.mdx`
- `src/content/docs/compendium/diy-estufa-tlud-latas.mdx`
- `src/data/glossary.json` (24 términos), `src/data/compendium.json` (18 entradas: 6 locales + 12 externas).
- `src/content/docs/courses/cooking-offgrid/01-estrategia-hibrida-llano.mdx` (links directos a las 4 guías DIY).
- `SESSION_STATE.md`.

---

## 3. Estado de verificación

- [x] `npm run check:compendium` (18 recursos válidos)
- [x] `npm run build` exitoso con Node 24
- [x] Push a `main` y comentarios de avance registrados en Issues `#3` y `#6`

---

## 4. Cómo retomar la próxima sesión

### Prompt sugerido para iniciar la siguiente sesión

> "Retomemos `offgrid-home-lab` leyendo `SESSION_STATE.md` y `docs/handoffs/004-guias-diy-horno-solar-cohete-tlud.md`. Hoy avancemos con [Issue #1 Lección 02 / Issue #2 primer experimento en casa / nueva guía DIY de Cocina Solar CooKit o Leñero Seco]."
