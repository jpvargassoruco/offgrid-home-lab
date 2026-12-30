# SESSION_STATE.md — Estado Vivo del Proyecto

> **Última actualización:** 2026-12-30 · **Último handoff:** [`docs/handoffs/013-r2-bucket-curso02-energia-solar.md`](./docs/handoffs/013-r2-bucket-curso02-energia-solar.md)

## 1. Identidad y contexto fijado

- **Directorio local:** `/home/kali/personal_dev/offgrid-home-lab`
- **Repositorio GitHub:** `https://github.com/jpvargassoruco/offgrid-home-lab` (público · ultraliviano `< 10 MB`)
- **Sitio web (GitHub Pages):** `https://jpvargassoruco.github.io/offgrid-home-lab/`
- **Bucket Cloudflare R2 (Biblioteca PDF):** `offgrid-home-lab-pdfs` · `https://pub-35c13a4d811044788c523691d76c116f.r2.dev` (creado, CORS activo, `SHA256SUMS.txt` y `ATTRIBUTION_AND_LICENSES.md` verificados HTTP 200; 16 PDFs descargados en `.cache/pdf-library/pdfs/` listos para `aws s3 sync`)
- **Stack:** Astro 7 + Starlight (bilingüe ES/EN) + Pagefind offline + GitHub Actions · **Node 24** (`.nvmrc`)
- **Doble escala en el Llano / Trópico boliviano (Santa Cruz, Beni, Pando):**
  - **Escala A:** Casa urbana / periurbana con patio o terraza.
  - **Escala B:** Propiedad en el campo / finca autosuficiente (6 Pilares Off-Grid).
- **Hito alcanzado:** **Bucket Cloudflare R2 aprovisionado (`#12` en cierre) + Investigación 04 (`#13`) + Curso 02 completo (6/6 lecciones + 2 simuladores + 8 SVG + 2 Guías DIY, `#14`) + 50 recursos en Compendio + 62 términos en Glosario**.

---

## 2. Qué ya está operativo hoy

- **Curso 01: Cocción sin Gas en el Llano Boliviano (6 de 6 lecciones — 100% COMPLETO):**
  - L01 Estrategia Híbrida · L02 Olla Bruja (50 platos bolivianos) · L03 Cocinas/Hornos Solares · L04 Estufas Cohete y TLUD · L05 Biogás Doméstico · L06 Cocción Eléctrica y Plan Anual.
- **Curso 02: Energía Eléctrica Off-Grid en el Llano Boliviano (6 de 6 lecciones — 100% COMPLETO):**
  1. [01. Auditoría Eléctrica y Recurso Solar en el Llano](./src/content/docs/courses/solar-offgrid/01-auditoria-electrica-y-sol-llano.mdx) *(con `SolarOffgridCalculator.astro`)*
  2. [02. Arquitectura 12 V / 24 V / 48 V, Paneles, MPPT e Inversores](./src/content/docs/courses/solar-offgrid/02-arquitectura-solar-12v-24v-48v-mppt.mdx)
  3. [03. Baterías LiFePO4: Armado DIY con BMS vs. Estaciones Portátiles](./src/content/docs/courses/solar-offgrid/03-baterias-lifepo4-diy-vs-portatil.mdx)
  4. [04. Protecciones contra Rayos, SPD, IP65 y Cableado Seguro](./src/content/docs/courses/solar-offgrid/04-protecciones-rayos-spd-ip65-cableado.mdx)
  5. [05. Generador de Respaldo Dual-Fuel e Híbrido para Temporales](./src/content/docs/courses/solar-offgrid/05-generador-respaldo-y-hibrido-lluvias.mdx) *(con `SolarBackupPlanner.astro`)*
  6. [06. Plan Modular (Fases 1–3) y Simulacro de Apagón 24–72 h](./src/content/docs/courses/solar-offgrid/06-plan-modular-y-simulacro-apagon-72h.mdx)
- **Investigaciones Técnicas Nivel 0 (4 publicadas en `.mdx` imprimible):**
  1. [01. Alternativas al GLP en el Llano (v2)](./src/content/docs/research/01-alternativas-glp-llano.mdx)
  2. [02. Estufa Cohete vs Gasificadora TLUD + Precios Locales](./src/content/docs/research/02-estufa-cohete-vs-tlud.mdx)
  3. [03. Viabilidad Numérica de Biodigestor Doméstico en el Llano](./src/content/docs/research/03-viabilidad-biodigestor-llano.mdx)
  4. [04. Energía Solar Tropical, PVGIS, Precios Bolivia y Normativa AETN (DS 4477 / DS 5167)](./src/content/docs/research/04-energia-solar-llano-aetn.mdx)
- **Biblioteca DIY (9 Guías 100% Offline), Archivo Offline y Biblioteca PDF (R2 + FlashDrive):**
  - *Cocción / Biogás (7):* Olla Bruja, Horno Solar, CooKit, Estufa Cohete 16 Ladrillos, TLUD Doble Lata, Leñero Seco Tropical, Biodigestor Tambor 200 L + Filtro H₂S.
  - *Energía Solar (2):* [Caja de Energía 12 V 100 Ah LiFePO4](./src/content/docs/compendium/diy-caja-energia-12v-lifepo4.mdx) y [Tablero de Protecciones Solar IP65](./src/content/docs/compendium/diy-tablero-protecciones-solar-tropical.mdx).
  - *Compendio y Glosario:* **50 recursos verificados** (`16 offline locales + 34 externos HTTP 200`) + **16 PDFs en `pdf-library.json`** (`184,62 MB` verificados en caché local) + **62 términos en Glosario A–Z**.
  - *Bitácora Lab:* `LAB-001` a `LAB-008` + ficha de campo imprimible en blanco.

---

## 3. Issues activos en GitHub (Backlog Roadmap v2.0)

| Issue | Prioridad | Fase | Resumen |
| :--- | :---: | :--- | :--- |
| **#2** | Alta | Fase 1 | `[Lab]: LAB-001 y LAB-002 — Auditoría GLP y prototipo Olla Bruja` |
| **#11** | Media | Fase 2 | `[i18n]: Paridad base en Inglés (/en/roadmap + glosario EN completo)` |
| **#12** | Media | Fase 2 | `[Infra/PDFs]: Subir los 16 PDFs a bucket R2 ya creado (offgrid-home-lab-pdfs) y activar PUBLIC_PDF_BASE_URL` |
| **#15** | Alta | Fase 3 | `[Course 03 / Pilar 1]: Agua Potable 365 Días — Lluvia, Pozo Solar DC, BioSand y SODIS` |
| **#16** | Media | Fase 3 | `[Research 05 / Movilidad]: Movilidad Eléctrica Ligera sin Gasolina (e-bikes y carga solar)` |
| **#17** | Media | Fase 4 | `[Course 04 / Pilar 3]: Producción Tropical y Conservación de Baja Energía` |
| **#18** | Media | Fase 4 | `[Course 05 / Pilar 5]: Saneamiento Ecológico (UDDT/Séptico), Aguas Grises e Inocuidad (4–6 h)` |
| **#19** | Media | Fase 5 | `[Course 06 / Pilar 4]: Vivienda Bioclimática Pasiva en el Trópico Boliviano` |
| **#20** | Media | Fase 5 | `[Course 07 / Pilar 6]: Comunicaciones y Navegación sin Torres (Mapas Offline, Meshtastic, VHF/HF)` |

*(Cerrados: **#1**, **#3**, **#4**, **#5**, **#6**, **#7**, **#8**, **#9**, **#10**, **#13**, **#14**).*

---

## 4. Siguiente paso exacto para la próxima sesión

1. **Cerrar `#12` en 2 minutos:** Crear un R2 API Token (permiso `Object Read & Write` solo en `offgrid-home-lab-pdfs`), ejecutar el comando `aws s3 sync` desde `.cache/pdf-library/pdfs/` y definir la variable de GitHub Actions `PUBLIC_PDF_BASE_URL = https://pub-35c13a4d811044788c523691d76c116f.r2.dev` (y probar `npm run build:flashdrive`).
2. **Continuar Fase 3 — Agua Potable 365 Días (`#15`, Curso 03):** Cosecha pluvial + *first-flush* + pozo solar DC por gravedad + BioSand/cerámico + WAPI/SODIS + Calculadora de Balance Hídrico + Guías DIY offline.
3. **Registrar pruebas reales en casa (`#2`):** `LAB-001` (GLP), `LAB-002` (Olla Bruja) o `LAB-007` (auditoría eléctrica).
