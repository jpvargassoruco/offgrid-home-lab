# Handoff 013 — Cloudflare R2 Aprovisionado (`#12`) + Investigación 04 (`#13`) + Curso 02 Solar Off-Grid Completo (`#14`)

- **Fecha:** 2026-12-30
- **Issues trabajados:** `Refs #12`, `Closes #13`, `Closes #14`
- **Branch / Base:** `main` (después de `c7fc477`)

---

## 1. Qué se completó en este bloque

### A. Infraestructura Cloudflare R2 (`#12` — Bucket creado y verificado; resta solo subir los 16 PDFs binarios con R2 API Token)
- Se aprovisionó en la cuenta de Cloudflare el bucket gratuito **`offgrid-home-lab-pdfs`** (`ENAM` / `Standard`, `10 GB` gratis y `0 USD` egreso).
- Se habilitó el dominio público gestionado **`https://pub-35c13a4d811044788c523691d76c116f.r2.dev`** y política CORS de lectura (`GET`/`HEAD`).
- Se descargaron y verificaron criptográficamente (**16/16 PDFs · `184,62 MB` · cabecera `%PDF-` + `SHA-256`**) en la caché local `.cache/pdf-library/pdfs/` (ignorada por Git).
- Se subieron y verificaron en vivo `SHA256SUMS.txt` (`HTTP 200 OK`) y `ATTRIBUTION_AND_LICENSES.md` en el bucket R2.
- Se actualizó `.github/workflows/deploy.yml` para inyectar `PUBLIC_PDF_BASE_URL: ${{ vars.PUBLIC_PDF_BASE_URL }}` al build de GitHub Pages, y se actualizaron `scripts/sync-pdfs-r2.mjs` y `src/content/docs/compendium/biblioteca-pdf.mdx` con el endpoint S3 y el dominio público exactos.

### B. Investigación 04 (`Closes #13`)
- Creada `src/content/docs/research/04-energia-solar-llano-aetn.mdx` (Nivel 0, imprimible, 0 LaTeX `$`, tablas `<= 6` columnas):
  - Auditoría eléctrica real (`Wh/día` y picos `W`) para 3 perfiles (Escala A Esencial `12 V`, Escala A Heladera+EPC `24 V`, Escala B Finca con Bomba+Freezer `48 V`).
  - Recurso solar mensual HSP (PVGIS / Global Solar Atlas) para Santa Cruz, Trinidad y Cobija con correcciones por *derating* térmico (`35–40 °C`), humedad y humo de chaqueo (`Ago–Oct`).
  - Marco regulatorio **AETN Bolivia (`DS 4477` y `DS 5167`, Nano/Micro/Minigeneración hasta `500 kW`)**, tarifas CRE/ENDE y explicación crítica de la **protección anti-isla**.
  - Matriz de precios Bolivia (Dic 2026, Bs y USD referencial) y ruta modular de 3 fases.

### C. Curso 02: Energía Eléctrica Off-Grid en el Llano Boliviano (`Closes #14`)
- **Sílabo + 6 Lecciones Nivel 0 completas** en `src/content/docs/courses/solar-offgrid/`:
  - `index.mdx` (`<CourseProgress courseId="solar-offgrid" />` con las 6 lecciones activas)
  - `01-auditoria-electrica-y-sol-llano.mdx`
  - `02-arquitectura-solar-12v-24v-48v-mppt.mdx`
  - `03-baterias-lifepo4-diy-vs-portatil.mdx`
  - `04-protecciones-rayos-spd-ip65-cableado.mdx`
  - `05-generador-respaldo-y-hibrido-lluvias.mdx`
  - `06-plan-modular-y-simulacro-apagon-72h.mdx`
- **2 Simuladores Interactivos 100% Offline (`aria-live="polite"`, impresión limpia):**
  - `src/components/SolarOffgridCalculator.astro` (dimensionamiento completo `12/24/48 V`, paneles, LiFePO4, MPPT, inversor y presupuesto en Bs/USD para Santa Cruz/Trinidad/Cobija).
  - `src/components/SolarBackupPlanner.astro` (cálculo de autonomía en temporales nublados de 2–7 días con generador + cargador AC-DC dedicado vs sobredimensionar baterías).
- **8 Diagramas Técnicos SVG Locales:** `SolarOffgridDiagramsA.astro` (4) y `SolarOffgridDiagramsB.astro` (4).
- **2 Nuevas Guías DIY 100% Offline e Imprimibles (total 9):**
  - `src/content/docs/compendium/diy-caja-energia-12v-lifepo4.mdx`
  - `src/content/docs/compendium/diy-tablero-protecciones-solar-tropical.mdx`

### D. Integración Global
- `src/data/glossary.json`: **+10 términos solares** (total **62 términos**).
- `src/data/compendium.json`: **+5 recursos verificados** (3 locales + `PVGIS JRC` + `gendis2.aetn.gob.bo/gd` HTTP 200; total **50 recursos**: 16 locales + 34 externos).
- `astro.config.mjs`, `src/content/docs/index.mdx`, `src/content/docs/lab/index.mdx` (`LAB-007` y `LAB-008`), `ROADMAP.md`, `src/content/docs/roadmap.md` y `SESSION_STATE.md` actualizados.

---

## 2. Validación ejecutada

- `npm run check:compendium`: 50 recursos + 16 PDFs verificados + rutas internas en disco validadas.
- `npm run check:links`: 34/34 URLs externas HTTP 200.
- Auditoría automática de integridad `<Term>` / `<LessonGlossary>` contra `glossary.json` y cero `$` LaTeX en los nuevos `.mdx`.
- `npm run build` (Node 24): compilación completa de Astro + Starlight + Pagefind sin errores.

---

## 3. Siguiente paso exacto

1. Subir los 16 PDFs cacheados a `offgrid-home-lab-pdfs` con tu R2 API Token (`aws s3 sync`) y activar `PUBLIC_PDF_BASE_URL` en GitHub Actions Variables para cerrar **`#12`**.
2. Continuar **Fase 3 — Curso 03: Agua Potable 365 Días (`#15`)** e **Investigación 05: Movilidad Eléctrica (`#16`)**, o registrar tus pruebas reales en casa (`#2`).
