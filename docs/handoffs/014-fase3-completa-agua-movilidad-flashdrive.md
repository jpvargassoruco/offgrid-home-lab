# Handoff 014 — Fase 3 100% Completa: Curso 03 Agua Potable 365 Días (`#15`), Investigación 05 Movilidad Eléctrica (`#16`) y FlashDrive Autocontenido Ensamblado

- **Fecha:** 2026-12-30
- **Issues trabajados:** `Closes #15`, `Closes #16`
- **Branch / Base:** `main` (después de `a3f4c23`)

---

## 1. Qué se completó en este bloque

### A. Curso 03: Agua Potable 365 Días en el Llano Boliviano (`Closes #15`)
- **Sílabo + 6 Lecciones Nivel 0 completas** en `src/content/docs/courses/water-offgrid/`:
  - `index.mdx` (`<CourseProgress courseId="water-offgrid" />` con las 6 lecciones activas)
  - `01-balance-hidrico-llano-y-demanda.mdx`
  - `02-cosecha-lluvia-first-flush-cisternas.mdx`
  - `03-pozos-arroyos-bombeo-solar-dc.mdx`
  - `04-tren-filtracion-biosand-ceramico-carbon.mdx`
  - `05-desinfeccion-hervido-wapi-sodis-cloro.mdx`
  - `06-almacenamiento-calidad-y-simulacro-agua-72h.mdx`
- **2 Simuladores Interactivos 100% Offline (`aria-live="polite"`, impresión limpia):**
  - `src/components/WaterHarvestCalculator.astro` (balance hídrico bimodal Santa Cruz/Trinidad/Cobija, volumen de cisterna, capacidad de *First-Flush* en litros y metros de PVC 4").
  - `src/components/WaterTreatmentPlanner.astro` (tren multi-barrera según turbidez NTU, dosis exacta de hipoclorito de sodio al `2,5%` y `5%` en gotas y mL, botellas PET para SODIS y pasteurización WAPI `65 °C`).
- **8 Diagramas Técnicos SVG Locales:** `WaterOffgridDiagramsA.astro` (4) y `WaterOffgridDiagramsB.astro` (4).
- **2 Guías DIY 100% Offline e Imprimibles (total 11):**
  - `src/content/docs/compendium/diy-desviador-first-flush-lluvia.mdx` (`< 180 Bs`, PVC `4"`)
  - `src/content/docs/compendium/diy-filtro-biosand-y-ceramico.mdx` (`< 220 Bs`, 2 baldes grado alimenticio + capas BioSand)

### B. Investigación 05: Movilidad Eléctrica Ligera sin Gasolina (`Closes #16`)
- Creada `src/content/docs/research/05-movilidad-electrica-llano.mdx` (Nivel 0, imprimible, 0 LaTeX `$`, tablas `<= 6` columnas):
  - Matemática energética real (`Wh/km` y `Bs/100 km`) comparando e-bike, e-cargo/remolque y moto eléctrica ligera frente a gasolina subsidiada vs. precio real/escasez.
  - Conversión DIY (*Motor Hub* vs. *Mid-Drive*), seguridad térmica `LiFePO4` vs. `NMC` a `38 °C`, tropicalización `IP65` contra lluvia/barro y recarga directa desde el sistema solar del Curso 02.

### C. Integración Global + Ensamblaje del FlashDrive Autocontenido
- `src/data/glossary.json`: **+10 términos** de agua y movilidad (total **72 términos**).
- `src/data/compendium.json`: **+3 recursos locales offline** (total **53 recursos verificados**: 19 locales + 34 externos HTTP 200).
- `astro.config.mjs`, `src/content/docs/index.mdx`, `src/content/docs/lab/index.mdx` (`LAB-009` y `LAB-010`), `ROADMAP.md`, `src/content/docs/roadmap.md` y `SESSION_STATE.md` actualizados.
- **Paquete FlashDrive local ensamblado y verificado** en `flashdrive-dist/` (ignorado por Git) con el sitio compilado (3 cursos, 18 lecciones, 5 investigaciones, 11 guías DIY), los 16 PDFs verificados (`184,62 MB`), `SHA256SUMS.txt`, `ATTRIBUTION_AND_LICENSES.md`, `ABRIR_OFFLINE.html` y `README_EMERGENCIA.txt`.

---

## 2. Validación ejecutada

- Auditoría automatizada de `<Term>`, `<LessonGlossary>`, frontmatter YAML y cero `$` LaTeX en los 10 nuevos `.mdx`: **0 errores**.
- `npm run check:compendium`: **53 recursos + 16 PDFs válidos**.
- `npm run build` (Node 24): compilación completa + índice Pagefind sin errores.
- `npm run build:flashdrive -- --out flashdrive-dist --pack all --skip-build`: ensamblaje exitoso con verificación `%PDF-` y `SHA-256` de los 16 manuales.

---

## 3. Siguiente paso exacto

1. Arrancar **Fase 4** en paralelo: **Curso 04 — Alimentos Tropicales y Conservación (`#17`)** + **Curso 05 — Saneamiento Ecológico UDDT, Aguas Grises e Inocuidad 4–6 h (`#18`)**.
2. Copiar la carpeta local `flashdrive-dist/` a tu pendrive USB físico y opcionalmente cerrar **`#12`** subiendo `.cache/pdf-library/pdfs/` a Cloudflare R2.
