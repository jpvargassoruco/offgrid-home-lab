# SESSION_STATE.md — Estado Vivo del Proyecto

> **Última actualización:** 2026-12-30 · **Último handoff:** [`docs/handoffs/012-qa-carbon-r2-indice-flashdrive.md`](./docs/handoffs/012-qa-carbon-r2-indice-flashdrive.md)

## 1. Identidad y contexto fijado

- **Directorio local:** `/home/kali/personal_dev/offgrid-home-lab`
- **Repositorio GitHub:** `https://github.com/jpvargassoruco/offgrid-home-lab` (público · ultraliviano `< 10 MB`)
- **Sitio web (GitHub Pages):** `https://jpvargassoruco.github.io/offgrid-home-lab/`
- **Stack:** Astro 7 + Starlight (bilingüe ES/EN) + Pagefind offline + GitHub Actions · **Node 24** (`.nvmrc`)
- **Doble escala en el Llano / Trópico boliviano (Santa Cruz, Beni, Pando):**
  - **Escala A:** Casa urbana / periurbana con patio o terraza.
  - **Escala B:** Propiedad en el campo / finca autosuficiente (6 Pilares Off-Grid).
- **Hito alcanzado:** **Auditoría Carbon 001 + QA P0/P1 resuelto + Curso 01 (6/6) + Compendio (45 recursos) + Biblioteca PDF (16 manuales ES/EN listos para Cloudflare R2 y FlashDrive 1-comando)**.

---

## 2. Qué ya está operativo hoy

- **Curso 01: Cocción sin Gas en el Llano Boliviano (6 de 6 lecciones — 100% COMPLETO + QA P0/P1 cerrado):**
  1. [01. Estrategia Híbrida de Cocción en el Llano](./src/content/docs/courses/cooking-offgrid/01-estrategia-hibrida-llano.mdx)
  2. [02. Olla Bruja (Retención Térmica) y Seguridad Alimentaria](./src/content/docs/courses/cooking-offgrid/02-olla-bruja-retencion-termica.mdx) *(recetario de 50 platos bolivianos)*
  3. [03. Cocinas y Hornos Solares para el Llano Boliviano](./src/content/docs/courses/cooking-offgrid/03-cocinas-hornos-solares-llano.mdx)
  4. [04. Estufas Cohete y TLUD sin Humo para Época de Lluvias](./src/content/docs/courses/cooking-offgrid/04-estufas-cohete-tlud-lluvias.mdx)
  5. [05. Biogás Doméstico en el Clima Cálido del Llano (25–35 °C)](./src/content/docs/courses/cooking-offgrid/05-biogas-domestico-llano.mdx)
  6. [06. Cocción Eléctrica Eficiente y Plan Anual (Seca vs Lluvias)](./src/content/docs/courses/cooking-offgrid/06-coccion-electrica-y-plan-anual.mdx)
- **Investigaciones Técnicas Nivel 0 (3 publicadas en `.mdx` imprimible):**
  1. [01. Alternativas al GLP en el Llano (v2)](./src/content/docs/research/01-alternativas-glp-llano.mdx)
  2. [02. Estufa Cohete vs Gasificadora TLUD + Precios Locales](./src/content/docs/research/02-estufa-cohete-vs-tlud.mdx)
  3. [03. Viabilidad Numérica de Biodigestor Doméstico en el Llano](./src/content/docs/research/03-viabilidad-biodigestor-llano.mdx)
- **Biblioteca DIY, Archivo Offline y Biblioteca PDF (R2 + FlashDrive):**
  - **7 Guías DIY 100% Offline** (`Olla Bruja`, `Horno Solar`, `CooKit`, `Estufa Cohete 16 Ladrillos`, `TLUD Doble Lata`, `Leñero Seco Tropical`, `Biodigestor 200 L + Filtro H₂S`).
  - [Guía de Archivo Offline y Respaldo 3-2-1](./src/content/docs/compendium/guia-archivo-offline.mdx) + [Biblioteca PDF Open-Source (16 manuales ES/EN)](./src/content/docs/compendium/biblioteca-pdf.mdx).
  - **Scripts CLI (0 dependencias npm):** `npm run build:flashdrive` (crea pendrive 100% autocontenido) y `npm run sync:r2` (sincroniza los 16 PDFs a Cloudflare R2 / S3 con SHA-256).
- **Compendio y Glosario:** **45 recursos** (`13 offline locales + 32 externos HTTP 200`) + **16 PDFs en `pdf-library.json`** + **52 términos en Glosario A–Z**.
- **Auditoría y Roadmap v2.0:** [001-auditoria-carbon-calidad-pdfs-campo.md](./docs/audits/001-auditoria-carbon-calidad-pdfs-campo.md) + [ROADMAP.md](./ROADMAP.md).

---

## 3. Issues activos en GitHub (Backlog Roadmap v2.0)

| Issue | Prioridad | Fase | Resumen |
| :--- | :---: | :--- | :--- |
| **#2** | Alta | Fase 1 | `[Lab]: LAB-001 y LAB-002 — Auditoría GLP y prototipo Olla Bruja` |
| **#11** | Media | Fase 2 | `[i18n]: Paridad base en Inglés (/en/roadmap + glosario EN completo)` |
| **#12** | Media | Fase 2 | `[Infra/PDFs]: Configurar bucket Cloudflare R2 (10 GB gratis) y subir los 16 PDFs con sync:r2` |
| **#13** | Alta | Fase 3 | `[Research 04 / Pilar 2]: Auditoría eléctrica, PVGIS/Llano, precios Bolivia y normativa AETN` |
| **#14** | Alta | Fase 3 | `[Course 02 / Pilar 2]: Energía Eléctrica Solar FV Off-Grid, LiFePO4, SPD/IP65 y Generador` |
| **#15** | Alta | Fase 3 | `[Course 03 / Pilar 1]: Agua Potable 365 Días — Lluvia, Pozo Solar DC, BioSand y SODIS` |
| **#16** | Media | Fase 3 | `[Research 05 / Movilidad]: Movilidad Eléctrica Ligera sin Gasolina (e-bikes y carga solar)` |
| **#17** | Media | Fase 4 | `[Course 04 / Pilar 3]: Producción Tropical y Conservación de Baja Energía` |
| **#18** | Media | Fase 4 | `[Course 05 / Pilar 5]: Saneamiento Ecológico (UDDT/Séptico), Aguas Grises e Inocuidad (4–6 h)` |
| **#19** | Media | Fase 5 | `[Course 06 / Pilar 4]: Vivienda Bioclimática Pasiva en el Trópico Boliviano` |
| **#20** | Media | Fase 5 | `[Course 07 / Pilar 6]: Comunicaciones y Navegación sin Torres (Mapas Offline, Meshtastic, VHF/HF)` |

*(Cerrados: **#1**, **#3**, **#4**, **#5**, **#6**, **#7**, **#8**, **#9**, **#10**).*

---

## 4. Siguiente paso exacto para la próxima sesión

1. Probar en local tu primer **FlashDrive autocontenido** (`npm run build:flashdrive -- --out /ruta/pendrive --pack core`) o configurar tu bucket **Cloudflare R2** (`PUBLIC_PDF_BASE_URL`).
2. Registrar tus primeros experimentos reales en casa (`Issue #2`: `LAB-001` y `LAB-002` usando la ficha imprimible en `src/content/docs/lab/index.mdx`).
3. Arrancar la **Fase 3 del Roadmap v2.0** con los nuevos Issues abiertos: **Curso 02 (Energía Solar FV Off-Grid + LiFePO4 + SPD + Generador)** y **Curso 03 (Agua Potable 365 Días)**.
