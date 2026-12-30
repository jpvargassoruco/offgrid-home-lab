# Handoff 017 — Auditoría Carbon 002 (P0/P1 Cerrados) + 40 Recursos Open-Source + Curso 08 Salud Tropical + FlashDrive Maestro v2.1

- **Fecha:** 2026-12-30
- **Base:** `main` (después de `1698b12`)

---

## 1. Qué se completó en este bloque

### A. Auditoría #2 (`Gemini Carbon High`) y Cierre de Todos los P0/P1
- Publicado informe completo en `docs/audits/002-auditoria-carbon-opensource-salud-fase5.md` (`9,1 / 10`).
- **`[P0-FLASH-01]`:** Corregido `scripts/build-flashdrive.mjs` para copiar `dist/` a `sitio-web/offgrid-home-lab/` y generar `sitio-web/index.html` con redirección automática a `/offgrid-home-lab/`, resolviendo el 404 de CSS/JS/enlaces bajo servidor HTTP local; verificado en vivo con `python3 -m http.server`.
- **`[P0-ROADMAP-02]`:** Sincronizados `ROADMAP.md`, `src/content/docs/roadmap.md` y `src/content/docs/en/roadmap.md` a **v2.1 (7 Pilares · 8 Cursos)**.
- **`[P1-BUILD-03]`:** Eliminado el warning `elixir-heex` en `src/content/docs/lab/index.mdx` cambiando ```` ```markdown ```` por ```` ```text ```` (**0 warnings en `npm run build`**) y añadidos `LAB-018` y `LAB-019`.
- **`[P1-TAXON-04]` y `[P1-PRINT-05]`:** Añadidas categorías `health`, `food`, `shelter`, `comms` en `CompendiumCatalog.astro`, `GlossaryDirectory.astro`, `PdfLibraryCatalog.astro`, `check-compendium.mjs` y `build-flashdrive.mjs`; ocultados `#comp-count`, `#pdf-count` y `.calc-intro` en `@media print`.
- **`[P1-SYNC-06]`:** Actualizados `linkedPages` en `pdf-library.json` a Cursos 02–08, añadido manual oficial SODIS en español (`3,22 MB`) y actualizados conteos rezagados.

### B. Pilar 7 / Curso 08: Salud Comunitaria, Primeros Auxilios y Enfermedades Tropicales
- **Sílabo + 6 Lecciones Nivel 0** en `src/content/docs/courses/health-offgrid/` cumpliendo las **6 salvaguardas éticas y clínicas** (enfoque 100% prehospitalario, 0 prescripción de antibióticos/controlados, recuadros rojos de prohibiciones y tablas de signos de alarma):
  - `index.mdx`, `01-botiquin-tropical-conservacion-y-limites-eticos.mdx`, `02-deshidratacion-diarreas-y-suero-oral-oms.mdx`, `03-hemorragias-heridas-quemaduras-y-fracturas.mdx`, `04-dengue-vectores-llano-golpe-calor-y-surazos.mdx`, `05-mordeduras-serpientes-y-picaduras-ponzonosas.mdx`, `06-plan-evacuacion-medica-radio-y-simulacro-salud.mdx`.
- **Componentes:** `src/components/diagrams/HealthOffgridDiagrams.astro` (4 SVGs) + `src/components/HealthRehydrationTriagePlanner.astro` (calculadora determinista OMS de SRO + semáforo de banderas rojas de evacuación).
- **3 Guías DIY / Imprimibles (total 22):** `diy-botiquin-tropical-isotermico-ip65.mdx`, `diy-tarjetas-emergencia-sro-dengue-ofidismo.mdx` (4 tarjetas rojas plastificables) y `diy-camilla-improvisada-y-entablillado-campo.mdx`.
- **Glosario:** **+12 términos bilingües completos** (`category: "health"`, total **108/108 términos** con `analogyEn` y `boliviaNoteEn`).

### C. 40 Nuevos Recursos Open-Source Verificados (`HTTP 200`) + FlashDrive Maestro v2.1
- **`pdf-library.json` (23 manuales · `201,23 MB`):** +7 PDFs verificados (`CICR ES`, `ICRC EN`, `US Army TC 4-02.1`, `FM 4-25.11`, `OSHA 3317`, `OSHA 4305`, `Eawag SODIS ES`), todos descargados y verificados (`%PDF-` + `SHA-256`) en `.cache/pdf-library/pdfs/`.
- **`compendium.json` (97 recursos verificados):** +33 recursos externos (`Hesperian ES/EN`, `MSF ES/EN`, `IFRC`, `OMS Dengue/Ofidismo/Diarrea/Chagas`, `MedlinePlus`, `Kiwix WikiMed/Zimit/iFixit` y 16 repositorios `GitHub`/`GitLab`/`Codeberg`: `Meshtastic`, `Organic Maps`, `CoMaps`, `OsmAnd`, `Kiwix-Tools`, `CHIRP`, `Reticulum`, `Briar`, `F-Droid`, `Trail Sense`, `Gadgetbridge`, `diyBMSv4`, `LibreSolar`, `Emoncms`, `farmOS`) + 3 Guías DIY de Salud.
- **FlashDrive Maestro v2.1 ensamblado y probado en vivo en `flashdrive-dist/`:** sitio completo (8 cursos / 48 lecciones / 22 guías DIY) + 23 PDFs (`201,23 MB`) + `SHA256SUMS.txt` + `ATTRIBUTION_AND_LICENSES.md` + `ABRIR_OFFLINE.html`.

---

## 2. Validación ejecutada

- Auditoría `<Term>` / `<LessonGlossary>` / `108/108` bilingüe / cero `$` LaTeX: **0 errores**.
- `npm run check:compendium`: **97 recursos + 23 PDFs válidos**.
- `npm run build` (Node 24): **0 warnings** (`elixir-heex` eliminado), **183 páginas compiladas** e indexadas por Pagefind.
- `node scripts/sync-pdfs-r2.mjs`: **23/23 PDFs verificados (`201,23 MB`)**.
- `npm run build:flashdrive -- --out flashdrive-dist --pack all --skip-build` + prueba real `http.server` (`HTTP 200` en `/`, `/offgrid-home-lab/`, CSS y Curso 08).
