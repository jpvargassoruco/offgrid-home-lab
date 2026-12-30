# SESSION_STATE.md — Estado Vivo del Proyecto

> **Última actualización:** 2026-12-30 · **Último handoff:** [`docs/handoffs/016-fase5-completa-vivienda-comunicaciones.md`](./docs/handoffs/016-fase5-completa-vivienda-comunicaciones.md)

## 1. Identidad y contexto fijado

- **Directorio local:** `/home/kali/personal_dev/offgrid-home-lab`
- **Repositorio GitHub:** `https://github.com/jpvargassoruco/offgrid-home-lab` (público · ultraliviano `< 10 MB`)
- **Sitio web (GitHub Pages):** `https://jpvargassoruco.github.io/offgrid-home-lab/`
- **Bucket Cloudflare R2 (Biblioteca PDF):** `offgrid-home-lab-pdfs` · `https://pub-35c13a4d811044788c523691d76c116f.r2.dev` (creado, CORS activo, `SHA256SUMS.txt` y `ATTRIBUTION_AND_LICENSES.md` en vivo; 16 PDFs cacheados esperando subida S3 `#12`)
- **Paquete FlashDrive local:** `flashdrive-dist/` (pendiente de re-ensamblar tras Auditoría #2 + eventual Curso 08 Salud)
- **Stack:** Astro 7 + Starlight (bilingüe ES/EN) + Pagefind offline + GitHub Actions · **Node 24** (`.nvmrc`)
- **Hito alcanzado:** **FASES 0 A 5 COMPLETAS AL 100% (TODOS LOS 6 PILARES) — 7 Cursos Nivel 0 (42 lecciones), 5 Investigaciones Bolivia, 19 Guías DIY, 14 Simuladores Offline, 46 Diagramas SVG, 61 Recursos en Compendio y 96 Términos Bilingües ES/EN (163 páginas compiladas)**.

---

## 2. Qué ya está operativo hoy

- **7 Cursos Nivel 0 (42 de 42 lecciones — 100%):**
  1. **Curso 01:** Cocción sin Gas en el Llano (6/6)
  2. **Curso 02:** Energía Eléctrica Solar Off-Grid, LiFePO4, SPD y Generador (6/6)
  3. **Curso 03:** Agua Potable 365 Días — Lluvia, Pozo Solar DC, BioSand y SODIS (6/6)
  4. **Curso 04:** Producción Tropical y Conservación de Baja Energía (6/6)
  5. **Curso 05:** Saneamiento Ecológico UDDT, Aguas Grises e Inocuidad 4–6 h (6/6)
  6. **Curso 06:** Vivienda Bioclimática Pasiva en el Trópico Boliviano (6/6 + `ShelterPassivePlanner` + 4 SVG)
  7. **Curso 07:** Comunicaciones y Navegación sin Torres — Mapas, Meshtastic, VHF/HF y SOS (6/6 + `CommsLinkPlanner` + 4 SVG)
- **Investigaciones Técnicas Nivel 0 (5):** GLP · Cohete/TLUD · Biogás · Solar PVGIS/AETN · Movilidad Eléctrica.
- **Biblioteca DIY (19 Guías 100% Offline):** 7 Cocción/Biogás + 2 Solar + 2 Agua + 2 Alimentos + 2 Saneamiento + 2 Vivienda (`diy-techo-ventilado-barrera-radiante`, `diy-cerramiento-surazo-mosquitera`) + 2 Comunicaciones (`diy-nodo-solar-meshtastic-ip65`, `diy-kit-navegacion-offline-bolivia`).
- **Compendio, Glosario y Lab:** **61 recursos verificados** (`27 locales + 34 externos HTTP 200`), **96 términos bilingües ES/EN** (`analogyEn`/`boliviaNoteEn` al 100%), **16 PDFs** (`184,62 MB`) y `LAB-001` a `LAB-017`.

---

## 3. Issues activos en GitHub y próximos frentes solicitados por el usuario

| Issue / Frente | Prioridad | Fase | Resumen |
| :--- | :---: | :--- | :--- |
| **Auditoría #2 Carbon + Repos Open-Source** | Alta | QA / Fase 6 | Revisión integral de los 7 cursos + ampliar búsqueda a repos GitHub/GitLab/Codeberg/Kiwix `.zim` (EN/ES). *(Subagente Carbon bloqueado temporalmente por cuota `429`, reinicio ~2h 30m)* |
| **Nuevo Pilar 7 / Curso 08 (Salud)** | Alta | Expansión | Salud comunitaria, Primeros Auxilios en zonas remotas y prevención de enfermedades tropicales del Llano (dengue, SRO, heridas, mordeduras ofídicas, botiquín y manuales médicos open-source como Hesperian / WikiMed). |
| **#12** | Media | Fase 2 | `[Infra/PDFs]: Subir los 16 PDFs a bucket R2 (offgrid-home-lab-pdfs) y activar PUBLIC_PDF_BASE_URL` |
| **#2** | Alta | Fase 1 | `[Lab]: LAB-001 y LAB-002 — Auditoría GLP y prototipo Olla Bruja (mediciones reales del usuario)` |

*(Cerrados: **#1**, **#3**, **#4**, **#5**, **#6**, **#7**, **#8**, **#9**, **#10**, **#11**, **#13**, **#14**, **#15**, **#16**, **#17**, **#18**, **#19**, **#20**).*
