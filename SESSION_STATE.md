# SESSION_STATE.md — Estado Vivo del Proyecto

> **Última actualización:** 2026-12-30 · **Último handoff:** [`docs/handoffs/015-fase4-completa-alimentos-saneamiento-i18n.md`](./docs/handoffs/015-fase4-completa-alimentos-saneamiento-i18n.md)

## 1. Identidad y contexto fijado

- **Directorio local:** `/home/kali/personal_dev/offgrid-home-lab`
- **Repositorio GitHub:** `https://github.com/jpvargassoruco/offgrid-home-lab` (público · ultraliviano `< 10 MB`)
- **Sitio web (GitHub Pages):** `https://jpvargassoruco.github.io/offgrid-home-lab/`
- **Bucket Cloudflare R2 (Biblioteca PDF):** `offgrid-home-lab-pdfs` · `https://pub-35c13a4d811044788c523691d76c116f.r2.dev` (creado, CORS activo, `SHA256SUMS.txt` y `ATTRIBUTION_AND_LICENSES.md` en vivo; 16 PDFs cacheados en `.cache/pdf-library/pdfs/` esperando subida S3 `#12`)
- **Paquete FlashDrive local:** `flashdrive-dist/` (pendiente de re-ensamblar al cierre de Fase 5 cuando estén los 7 cursos completos)
- **Stack:** Astro 7 + Starlight (bilingüe ES/EN) + Pagefind offline + GitHub Actions · **Node 24** (`.nvmrc`)
- **Hito alcanzado:** **FASES 0, 1, 2, 3 y 4 COMPLETAS — 5 Cursos Nivel 0 (30 lecciones), 5 Investigaciones Bolivia, 15 Guías DIY, 12 Simuladores Offline, 38 Diagramas SVG, 57 Recursos en Compendio y 84 Términos Bilingües ES/EN**.

---

## 2. Qué ya está operativo hoy

- **Curso 01: Cocción sin Gas en el Llano (6/6 — 100%)**
- **Curso 02: Energía Eléctrica Off-Grid en el Llano (6/6 — 100%)**
- **Curso 03: Agua Potable 365 Días en el Llano (6/6 — 100%)**
- **Curso 04: Producción Tropical y Conservación de Baja Energía (6/6 — 100%):**
  1. [01. Camas Elevadas, Suelo Tropical (Terra Preta) y Cultivos](./src/content/docs/courses/food-offgrid/01-camas-elevadas-suelo-tropical-y-cultivos.mdx)
  2. [02. Semillas Criollas y Crianza Menor ↔ Biodigestor](./src/content/docs/courses/food-offgrid/02-semillas-criollas-y-crianza-menor-biogas.mdx)
  3. [03. Deshidratado Solar Indirecto y Fermentación Láctica](./src/content/docs/courses/food-offgrid/03-deshidratado-solar-y-fermentacion-tropical.mdx)
  4. [04. Envasado Seguro (Canning pH 4,6) y Botulismo](./src/content/docs/courses/food-offgrid/04-envasado-seguro-canning-y-botulismo.mdx)
  5. [05. Despensa Hermética de Granos y Aflatoxinas](./src/content/docs/courses/food-offgrid/05-despensa-hermetica-granos-y-micotoxinas.mdx) *(con `FoodPantryPlanner.astro`)*
  6. [06. Integración Anual y Simulacro 7 Días (`LAB-012`)](./src/content/docs/courses/food-offgrid/06-integracion-despensa-y-simulacro-alimentos.mdx)
- **Curso 05: Saneamiento Ecológico, Aguas Grises e Inocuidad 4–6 h (6/6 — 100%):**
  1. [01. Principios de Saneamiento y Protección de Pozos (≥ 30 m)](./src/content/docs/courses/sanitation-offgrid/01-principios-saneamiento-y-proteccion-pozos.mdx)
  2. [02. Baño Seco Compostero con Separación de Orina (UDDT)](./src/content/docs/courses/sanitation-offgrid/02-bano-seco-compostero-uddt.mdx)
  3. [03. Sistemas Sépticos Seguros y Biodigestor Autolimpiable](./src/content/docs/courses/sanitation-offgrid/03-sistemas-septicos-seguros-y-biodigestor.mdx)
  4. [04. Aguas Grises: Trampa de Grasas y Círculo de Plátanos](./src/content/docs/courses/sanitation-offgrid/04-aguas-grises-trampa-grasas-biofiltro.mdx)
  5. [05. Inocuidad Alimentaria en Apagones (Regla 4–6 h)](./src/content/docs/courses/sanitation-offgrid/05-inocuidad-alimentaria-apagones-regla-4-6h.mdx) *(con `SanitationOutagePlanner.astro`)*
  6. [06. Higiene de Emergencia y Simulacro Sanitario (`LAB-013`)](./src/content/docs/courses/sanitation-offgrid/06-higiene-emergencia-y-simulacro-sanitario.mdx)
- **Investigaciones Técnicas Nivel 0 (5):** GLP · Cohete/TLUD · Biogás · Solar PVGIS/AETN · Movilidad Eléctrica.
- **Biblioteca DIY (15 Guías 100% Offline):** 7 Cocción/Biogás + 2 Solar + 2 Agua + 2 Alimentos (`diy-deshidratador-solar-indirecto`, `diy-almacenamiento-hermetico-granos`) + 2 Saneamiento (`diy-bano-seco-uddt`, `diy-trampa-grasas-biofiltro-platanos`).
- **Paridad EN (`#11`):** `/en/roadmap`, `/en/` actualizado, y **84/84 términos** con `analogyEn` y `boliviaNoteEn` en `Term.astro` y `GlossaryDirectory.astro`.
- **Compendio y Lab:** **57 recursos verificados** (`23 locales + 34 externos HTTP 200`), **16 PDFs** (`184,62 MB`) y `LAB-001` a `LAB-013`.

---

## 3. Issues activos en GitHub (Solo 4 restantes para completar el plan base + Lab/R2)

| Issue | Prioridad | Fase | Resumen |
| :--- | :---: | :--- | :--- |
| **#19** | Alta | Fase 5 | `[Course 06 / Pilar 4]: Vivienda Bioclimática Pasiva en el Trópico Boliviano (Aleros, Ventilación y Surazos)` |
| **#20** | Alta | Fase 5 | `[Course 07 / Pilar 6]: Comunicaciones y Navegación sin Torres (Mapas Offline, Meshtastic Solar, VHF/HF y SOS)` |
| **#12** | Media | Fase 2 | `[Infra/PDFs]: Subir los 16 PDFs a bucket R2 (offgrid-home-lab-pdfs) y activar PUBLIC_PDF_BASE_URL` |
| **#2** | Alta | Fase 1 | `[Lab]: LAB-001 y LAB-002 — Auditoría GLP y prototipo Olla Bruja (mediciones reales del usuario)` |

*(Cerrados: **#1**, **#3**, **#4**, **#5**, **#6**, **#7**, **#8**, **#9**, **#10**, **#11**, **#13**, **#14**, **#15**, **#16**, **#17**, **#18**).*

---

## 4. Siguiente paso exacto para la próxima sesión

1. **Cerrar Fase 5 completa en paralelo:** **Curso 06 — Vivienda Bioclimática Pasiva Tropical (`#19`)** + **Curso 07 — Comunicaciones y Navegación sin Torres (`#20`)** + sus Guías DIY y simuladores.
2. **Re-ensamblar el FlashDrive maestro (`flashdrive-dist/`)** una vez completos los **7 cursos (42 lecciones)** y los 6 pilares.
3. Opcional: cerrar **`#12`** (subida S3 a Cloudflare R2 con token del usuario) y registrar pruebas domiciliarias reales (**`#2`**).
