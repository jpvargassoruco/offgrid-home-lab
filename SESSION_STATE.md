# SESSION_STATE.md — Estado Vivo del Proyecto

> **Última actualización:** 2026-12-30 · **Último handoff:** [`docs/handoffs/017-auditoria2-salud-curso08-opensource-flashdrive-v2.md`](./docs/handoffs/017-auditoria2-salud-curso08-opensource-flashdrive-v2.md)

## 1. Identidad y contexto fijado

- **Directorio local:** `/home/kali/personal_dev/offgrid-home-lab`
- **Repositorio GitHub:** `https://github.com/jpvargassoruco/offgrid-home-lab` (público · ultraliviano `< 10 MB`)
- **Sitio web (GitHub Pages):** `https://jpvargassoruco.github.io/offgrid-home-lab/`
- **Bucket Cloudflare R2 (Biblioteca PDF):** `offgrid-home-lab-pdfs` · `https://pub-35c13a4d811044788c523691d76c116f.r2.dev` (creado, CORS activo, `SHA256SUMS.txt` y `ATTRIBUTION_AND_LICENSES.md` en vivo; 23 PDFs `201,23 MB` cacheados localmente esperando subida S3 `#12`)
- **FlashDrive Maestro v2.1 ensamblado y probado en vivo:** `flashdrive-dist/` (ignorado por Git; bug P0 `base` corregido en `sitio-web/offgrid-home-lab/` + redirect `sitio-web/index.html`, probado HTTP 200 con servidor local; incluye 8 cursos / 48 lecciones + 22 guías DIY + 23 PDFs verificados con `SHA256SUMS.txt`)
- **Stack:** Astro 7 + Starlight (bilingüe ES/EN) + Pagefind offline + GitHub Actions · **Node 24** (`.nvmrc`)
- **Hito alcanzado:** **PLATAFORMA COMPLETA v2.1 (7 PILARES · 8 CURSOS · 48 LECCIONES · 22 GUÍAS DIY · 15 SIMULADORES · 108 TÉRMINOS BILINGÜES · 97 RECURSOS VERIFICADOS · 23 PDFs · 0 WARNINGS EN BUILD · AUDITORÍA CARBON 002 P0/P1 CERRADA)**.

---

## 2. Qué ya está operativo hoy

- **8 Cursos Nivel 0 (48 de 48 lecciones — 100%):**
  1. **Curso 01:** Cocción sin Gas en el Llano (6/6)
  2. **Curso 02:** Energía Eléctrica Solar Off-Grid, LiFePO4, SPD y Generador (6/6)
  3. **Curso 03:** Agua Potable 365 Días — Lluvia, Pozo Solar DC, BioSand y SODIS (6/6)
  4. **Curso 04:** Producción Tropical y Conservación de Baja Energía (6/6)
  5. **Curso 05:** Saneamiento Ecológico UDDT, Aguas Grises e Inocuidad 4–6 h (6/6)
  6. **Curso 06:** Vivienda Bioclimática Pasiva en el Trópico Boliviano (6/6)
  7. **Curso 07:** Comunicaciones y Navegación sin Torres — Mapas, Meshtastic, VHF/HF y SOS (6/6)
  8. **Curso 08 (Pilar 7):** Salud Comunitaria, Primeros Auxilios y Enfermedades Tropicales (6/6 + `HealthRehydrationTriagePlanner` + 4 SVG + 6 salvaguardas éticas)
- **Investigaciones Técnicas Nivel 0 (5):** GLP · Cohete/TLUD · Biogás · Solar PVGIS/AETN · Movilidad Eléctrica.
- **Biblioteca DIY (22 Guías 100% Offline):** 7 Cocción/Biogás + 2 Solar + 2 Agua + 2 Alimentos + 2 Saneamiento + 2 Vivienda + 2 Comunicaciones + **3 Salud** (`diy-botiquin-tropical-isotermico-ip65`, `diy-tarjetas-emergencia-sro-dengue-ofidismo`, `diy-camilla-improvisada-y-entablillado-campo`).
- **Compendio, Glosario, PDFs y Lab:** **97 recursos verificados** (`30 locales + 67 externos HTTP 200` incluyendo GitHub/GitLab/Codeberg/Kiwix `.zim`/Hesperian/OMS/MSF), **108 términos bilingües ES/EN**, **23 PDFs** (`201,23 MB`) y `LAB-001` a `LAB-019`.
- **Auditorías Carbon:** [001](./docs/audits/001-auditoria-carbon-calidad-pdfs-campo.md) y [002](./docs/audits/002-auditoria-carbon-opensource-salud-fase5.md) (todos los P0/P1 cerrados).

---

## 3. Issues activos en GitHub (Solo ejecución personal del usuario)

| Issue | Prioridad | Fase | Resumen |
| :--- | :---: | :--- | :--- |
| **#12** | Media | Fase 2 | `[Infra/PDFs]: Subir los 23 PDFs (201,23 MB) desde .cache/pdf-library/pdfs/ a bucket R2 offgrid-home-lab-pdfs y activar PUBLIC_PDF_BASE_URL` |
| **#2** | Alta | Fase 1 / 6 | `[Lab]: Registrar mediciones reales en casa y campo (LAB-001 a LAB-019)` |

*(Cerrados: **#1**, **#3**, **#4**, **#5**, **#6**, **#7**, **#8**, **#9**, **#10**, **#11**, **#13**, **#14**, **#15**, **#16**, **#17**, **#18**, **#19**, **#20**).*
