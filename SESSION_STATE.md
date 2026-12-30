# SESSION_STATE.md — Estado Vivo del Proyecto

> **Última actualización:** 2026-12-30 · **Último handoff:** [`docs/handoffs/014-fase3-completa-agua-movilidad-flashdrive.md`](./docs/handoffs/014-fase3-completa-agua-movilidad-flashdrive.md)

## 1. Identidad y contexto fijado

- **Directorio local:** `/home/kali/personal_dev/offgrid-home-lab`
- **Repositorio GitHub:** `https://github.com/jpvargassoruco/offgrid-home-lab` (público · ultraliviano `< 10 MB`)
- **Sitio web (GitHub Pages):** `https://jpvargassoruco.github.io/offgrid-home-lab/`
- **Bucket Cloudflare R2 (Biblioteca PDF):** `offgrid-home-lab-pdfs` · `https://pub-35c13a4d811044788c523691d76c116f.r2.dev` (creado, CORS activo, `SHA256SUMS.txt` y `ATTRIBUTION_AND_LICENSES.md` en vivo; 16 PDFs cacheados en `.cache/pdf-library/pdfs/` listos para `aws s3 sync`)
- **Paquete FlashDrive local ensamblado:** `flashdrive-dist/` (ignorado por Git; listo para copiar directo a cualquier pendrive USB: sitio compilado con los 3 cursos + 16 PDFs verificados + `ABRIR_OFFLINE.html` + `SHA256SUMS.txt`)
- **Stack:** Astro 7 + Starlight (bilingüe ES/EN) + Pagefind offline + GitHub Actions · **Node 24** (`.nvmrc`)
- **Hito alcanzado:** **FASE 3 100% COMPLETA — 3 Cursos Nivel 0 (18 lecciones), 5 Investigaciones Bolivia, 11 Guías DIY, 10 Simuladores Offline, 30 Diagramas SVG, 53 Recursos en Compendio, 72 Términos en Glosario y FlashDrive local ensamblado**.

---

## 2. Qué ya está operativo hoy

- **Curso 01: Cocción sin Gas en el Llano Boliviano (6/6 — 100%):** Estrategia híbrida · Olla Bruja (50 platos) · Solares · Cohete/TLUD · Biogás · Cocción eléctrica y Matriz anual.
- **Curso 02: Energía Eléctrica Off-Grid en el Llano (6/6 — 100%):** Auditoría y Sol (`SolarOffgridCalculator`) · Arquitectura `12/24/48 V` y MPPT · LiFePO4 DIY vs Portátil · Protecciones Rayos/SPD/IP65 · Generador Dual-Fuel (`SolarBackupPlanner`) · Plan Modular y Simulacro 72 h.
- **Curso 03: Agua Potable 365 Días en el Llano (6/6 — 100%):**
  1. [01. Balance Hídrico y Demanda en el Llano](./src/content/docs/courses/water-offgrid/01-balance-hidrico-llano-y-demanda.mdx) *(con `WaterHarvestCalculator.astro`)*
  2. [02. Cosecha de Lluvia, First-Flush y Cisternas](./src/content/docs/courses/water-offgrid/02-cosecha-lluvia-first-flush-cisternas.mdx)
  3. [03. Pozos, Arroyos y Bombeo Solar DC por Gravedad](./src/content/docs/courses/water-offgrid/03-pozos-arroyos-bombeo-solar-dc.mdx)
  4. [04. Tren de Filtración: BioSand, Cerámico y Carbón](./src/content/docs/courses/water-offgrid/04-tren-filtracion-biosand-ceramico-carbon.mdx)
  5. [05. Desinfección Final: Hervido, WAPI, SODIS y Cloro](./src/content/docs/courses/water-offgrid/05-desinfeccion-hervido-wapi-sodis-cloro.mdx) *(con `WaterTreatmentPlanner.astro`)*
  6. [06. Almacenamiento Seguro, Calidad y Simulacro 72 h](./src/content/docs/courses/water-offgrid/06-almacenamiento-calidad-y-simulacro-agua-72h.mdx)
- **Investigaciones Técnicas Nivel 0 (5 publicadas en `.mdx` imprimible):**
  1. Alternativas al GLP · 2. Cohete vs TLUD · 3. Biodigestor en el Llano · 4. Energía Solar PVGIS y AETN (`DS 4477/5167`) · 5. [Movilidad Eléctrica Ligera sin Gasolina en el Llano](./src/content/docs/research/05-movilidad-electrica-llano.mdx).
- **Biblioteca DIY (11 Guías 100% Offline):**
  - *Cocción/Biogás (7):* Olla Bruja, Horno Solar, CooKit, Estufa Cohete 16 Ladrillos, TLUD Doble Lata, Leñero Seco Tropical, Biodigestor Tambor 200 L.
  - *Energía Solar (2):* Caja de Energía 12 V 100 Ah LiFePO4, Tablero Protecciones IP65 SPD.
  - *Agua Potable (2):* [Desviador First-Flush PVC 4"](./src/content/docs/compendium/diy-desviador-first-flush-lluvia.mdx) y [Filtro Cerámico 2 Baldes + Capas BioSand](./src/content/docs/compendium/diy-filtro-biosand-y-ceramico.mdx).
- **Compendio, Glosario y Lab:** **53 recursos verificados** (`19 locales + 34 externos HTTP 200`), **72 términos A–Z**, **16 PDFs** (`184,62 MB` en caché + `flashdrive-dist/`) y `LAB-001` a `LAB-010`.

---

## 3. Issues activos en GitHub (Backlog Roadmap v2.0)

| Issue | Prioridad | Fase | Resumen |
| :--- | :---: | :--- | :--- |
| **#2** | Alta | Fase 1 | `[Lab]: LAB-001 y LAB-002 — Auditoría GLP y prototipo Olla Bruja` |
| **#11** | Media | Fase 2 | `[i18n]: Paridad base en Inglés (/en/roadmap + glosario EN completo)` |
| **#12** | Media | Fase 2 | `[Infra/PDFs]: Subir los 16 PDFs a bucket R2 ya creado (offgrid-home-lab-pdfs) y activar PUBLIC_PDF_BASE_URL` |
| **#17** | Alta | Fase 4 | `[Course 04 / Pilar 3]: Producción Tropical y Conservación de Baja Energía` |
| **#18** | Alta | Fase 4 | `[Course 05 / Pilar 5]: Saneamiento Ecológico (UDDT/Séptico), Aguas Grises e Inocuidad (4–6 h)` |
| **#19** | Media | Fase 5 | `[Course 06 / Pilar 4]: Vivienda Bioclimática Pasiva en el Trópico Boliviano` |
| **#20** | Media | Fase 5 | `[Course 07 / Pilar 6]: Comunicaciones y Navegación sin Torres (Mapas Offline, Meshtastic, VHF/HF)` |

*(Cerrados: **#1**, **#3**, **#4**, **#5**, **#6**, **#7**, **#8**, **#9**, **#10**, **#13**, **#14**, **#15**, **#16**).*

---

## 4. Siguiente paso exacto para la próxima sesión

1. **Arrancar Fase 4 (Pilares 3 y 5 en paralelo):** **Curso 04 — Producción Tropical y Conservación de Baja Energía (`#17`)** + **Curso 05 — Saneamiento Ecológico UDDT, Aguas Grises e Inocuidad 4–6 h (`#18`)**.
2. **Copiar `flashdrive-dist/` a un pendrive USB físico** (ya listo y verificado con los 3 cursos + 16 PDFs) y opcionalmente ejecutar `aws s3 sync` con tu R2 API Token para cerrar **`#12`**.
3. **Registrar pruebas reales en casa (`#2`):** `LAB-001` (GLP), `LAB-002` (Olla Bruja), `LAB-007` (electricidad) o `LAB-009` (agua).
