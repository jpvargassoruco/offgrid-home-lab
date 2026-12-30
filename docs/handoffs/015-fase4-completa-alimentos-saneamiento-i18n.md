# Handoff 015 — Fase 4 100% Completa (`#17` Curso 04 Alimentos + `#18` Curso 05 Saneamiento) y Paridad Base en Inglés (`#11`)

- **Fecha:** 2026-12-30
- **Issues trabajados:** `Closes #17`, `Closes #18`, `Closes #11`
- **Branch / Base:** `main` (después de `41dbd46`)

---

## 1. Qué se completó en este bloque

### A. Curso 04: Producción Tropical y Conservación de Baja Energía (`Closes #17`)
- **Sílabo + 6 Lecciones Nivel 0 completas** en `src/content/docs/courses/food-offgrid/`:
  - `index.mdx` (`<CourseProgress courseId="food-offgrid" />`)
  - `01-camas-elevadas-suelo-tropical-y-cultivos.mdx` (camas drenadas `35–40 cm`, *Terra Preta* con biocarbón TLUD + compost + biol, 8 cultivos resilientes del Llano, `LAB-011`)
  - `02-semillas-criollas-y-crianza-menor-biogas.mdx` (secado de semillas `< 8%` + crianza menor acoplada al biodigestor)
  - `03-deshidratado-solar-y-fermentacion-tropical.mdx` (deshidratado indirecto `45–60 °C` + lactofermentación en `25–35 °C`)
  - `04-envasado-seguro-canning-y-botulismo.mdx` (frontera `pH 4,6`, baño María vs. olla de presión `116–121 °C`, prevención de *Clostridium botulinum*)
  - `05-despensa-hermetica-granos-y-micotoxinas.mdx` (humedad `< 12%`, prueba de sal, aflatoxinas, PET/HDPE/Mylar+`O₂`, `FoodPantryPlanner`)
  - `06-integracion-despensa-y-simulacro-alimentos.mdx` (sinergia con Curso 01, presupuesto Bolivia y `LAB-012`)
- **Componentes:** `src/components/diagrams/FoodOffgridDiagrams.astro` (4 SVGs) + `src/components/FoodPantryPlanner.astro`.
- **2 Guías DIY Offline:** `diy-deshidratador-solar-indirecto.mdx` (`< 280 Bs`) y `diy-almacenamiento-hermetico-granos.mdx` (`< 150 Bs`).

### B. Curso 05: Saneamiento Ecológico, Aguas Grises e Inocuidad 4–6 h (`Closes #18`)
- **Sílabo + 6 Lecciones Nivel 0 completas** en `src/content/docs/courses/sanitation-offgrid/`:
  - `index.mdx` (`<CourseProgress courseId="sanitation-offgrid" />`)
  - `01-principios-saneamiento-y-proteccion-pozos.mdx` (barrera fecal-oral, `≥ 30 m` aguas abajo de pozos, `≥ 1,5 m` sobre napa freática)
  - `02-bano-seco-compostero-uddt.mdx` (separación de orina, doble cámara `6–12 meses`, mezcla secante y kit urbano 2 baldes)
  - `03-sistemas-septicos-seguros-y-biodigestor.mdx` (fosa bicámara/biodigestor autolimpiable + zanja/humedal vs. UDDT)
  - `04-aguas-grises-trampa-grasas-biofiltro.mdx` (trampa de grasas + biofiltro subsuperficial de plátanos cero charcos/cero *Aedes*)
  - `05-inocuidad-alimentaria-apagones-regla-4-6h.mdx` (regla estricta `4–6 h` heladera / `24–48 h` freezer, rescate `< 4 h`, `SanitationOutagePlanner`, *Tippy-Tap*)
  - `06-higiene-emergencia-y-simulacro-sanitario.mdx` (botiquín higiénico, residuos, vectores, presupuesto y `LAB-013`)
- **Componentes:** `src/components/diagrams/SanitationOffgridDiagrams.astro` (4 SVGs) + `src/components/SanitationOutagePlanner.astro`.
- **2 Guías DIY Offline:** `diy-bano-seco-uddt.mdx` (`< 220 Bs` emergencia / doble cámara) y `diy-trampa-grasas-biofiltro-platanos.mdx` (`< 260 Bs`).

### C. Paridad Base en Inglés (`Closes #11`)
- `src/data/glossary.json`: completados `analogyEn` y `boliviaNoteEn` en **84/84 términos**.
- `src/components/Term.astro` y `src/components/GlossaryDirectory.astro`: renderizado completo en inglés (`Analogy`, `In Bolivia's lowlands`, categoría `water`).
- Creado `src/content/docs/en/roadmap.md` (Master Roadmap v2.0 EN) y actualizada portada `src/content/docs/en/index.mdx`.

### D. Integración Global
- `src/data/compendium.json`: **+4 Guías DIY locales** (total **57 recursos verificados**: 23 locales + 34 externos HTTP 200).
- `astro.config.mjs`, `src/content/docs/index.mdx`, `src/content/docs/lab/index.mdx` (`LAB-011` a `LAB-013`), `ROADMAP.md`, `src/content/docs/roadmap.md` y `SESSION_STATE.md` actualizados.
- *FlashDrive:* Re-ensamblaje dejado pendiente por instrucción del usuario hasta completar Fase 5 (7 cursos completos).

---

## 2. Validación ejecutada

- Auditoría automatizada de `<Term>`, `<LessonGlossary>`, `analogyEn`/`boliviaNoteEn` (84/84) y cero `$` LaTeX en los 18 nuevos `.mdx`: **0 errores**.
- `npm run check:compendium`: **57 recursos + 16 PDFs válidos**.
- `npm run build` (Node 24): compilación completa de todas las páginas ES/EN + índice Pagefind sin errores.

---

## 3. Siguiente paso exacto

1. **Cerrar Fase 5 completa en paralelo:** **Curso 06 — Vivienda Bioclimática Pasiva Tropical (`#19`)** + **Curso 07 — Comunicaciones y Navegación sin Torres (`#20`)**.
2. Re-ensamblar `flashdrive-dist/` ya con los **7 cursos completos (42 lecciones)** y los 16 PDFs verificados.
