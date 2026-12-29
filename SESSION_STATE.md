# SESSION_STATE.md — Estado Vivo del Proyecto

> **Última actualización:** 2026-12-29 · **Último handoff:** [`docs/handoffs/002-autocontenido-glosario-imprimible.md`](./docs/handoffs/002-autocontenido-glosario-imprimible.md)

## 1. Identidad y contexto fijado

- **Directorio local:** `/home/kali/personal_dev/offgrid-home-lab`
- **Repositorio GitHub:** `https://github.com/jpvargassoruco/offgrid-home-lab` (público)
- **Sitio web (GitHub Pages):** `https://jpvargassoruco.github.io/offgrid-home-lab/`
- **Stack:** Astro 7 + Starlight (bilingüe ES/EN) + Pagefind offline + GitHub Actions · **Node 24** (`.nvmrc`)
- **Contexto domiciliario:** Casa con patio o terraza en el **Llano / Trópico boliviano** (Santa Cruz, Beni, Pando)
- **Fase activa:** **Fase 1 (Cocción sin gas / GLP)** · Estándar **Nivel 0 Autocontenido + Imprimible** activo

---

## 2. Qué ya está operativo hoy

- Plataforma bilingüe (ES raíz, EN `/en/`) compilando en < 2 s con búsqueda estática offline.
- **Glosario Técnico A–Z 100% Offline e Imprimible** (`/glossary/` y `/en/glossary/`):
  - `src/data/glossary.json` con **19 términos** (lenguaje simple + analogía cotidiana + nota práctica para el Llano + inglés).
  - Popups interactivos `<Term id="..." />` en cada lección (clic/tap, 0 internet, 0 librerías externas).
  - Versión **imprimible para Biblioteca** (`src/styles/print.css` + `<PrintButton />` + `<LessonGlossary />` auto-expandible al imprimir/PDF).
- **Curso 01: Cocción sin Gas en el Llano Boliviano**:
  - Sílabo con progreso local (`CourseProgress.astro`) y botón de impresión.
  - **Lección 01 (Nivel 0 autocontenida):** 17 términos con popups interactivos, **4 diagramas técnicos SVG locales** (Olla Bruja, Horno Solar, Estufa Cohete vs TLUD, Biodigestor Tubular), calculadora de reducción de GLP y glosario imprimible al final.
- **Compendio interactivo** (`src/data/compendium.json`) con **12 fuentes gratuitas verificadas (ES/EN)**.
- **Investigación 01** y **Bitácora de Laboratorio** listas.
- **Sistema de continuidad:** `ROADMAP.md`, `SESSION_STATE.md`, `AGENTS.md` (con Regla Editorial Nivel 0), `docs/WORKFLOW.md`, `docs/handoffs/001` y `002`.

---

## 3. Issues activos en GitHub (Backlog inmediato)

| Issue | Prioridad | Fase | Resumen |
| :--- | :--- | :--- | :--- |
| **#1** | Alta | Fase 1 | `[Course]: Curso 01 — Lección 02: Olla Bruja (retención térmica) y seguridad alimentaria` |
| **#2** | Alta | Fase 1 | `[Lab]: LAB-001 y LAB-002 — Auditoría de GLP (3 días) y primer prototipo de Olla Bruja` |
| **#3** | Alta | Fase 1 | `[Research]: Comparativa técnica Estufa Cohete vs Gasificadora TLUD + precios locales en el Llano` |
| **#4** | Media | Fase 1 | `[Research]: Viabilidad real de biodigestor doméstico en clima cálido del Llano (25-35 °C)` |
| **#5** | Media | Fase 2 | `[Compendium]: Ampliar catálogo a 30+ fuentes gratuitas (ES/EN) y agregar validador JSON en CI` |
| **#6** | Media | Fase 1 | `[Course]: Curso 01 — Lección 03: Cocinas y hornos solares para latitudes tropicales de Bolivia` |

*(Cerrado hoy: **#7** — Cursos 100% autocontenidos offline con glosario interactivo, diagramas SVG y versión imprimible para Biblioteca).*

---

## 4. Siguiente paso exacto para la próxima sesión

1. Abrir el proyecto en `/home/kali/personal_dev/offgrid-home-lab` (y eliminar `/home/kali/personal_dev/energia_renovable` si aún existe).
2. Probar la nueva **Lección 01** (popups `<Term />`, 4 diagramas SVG y botón **Imprimir / Guardar PDF** para tu Biblioteca).
3. Continuar con **#1** (*Lección 02: Olla Bruja — siguiendo ya el estándar Nivel 0 con diagramas SVG, popups y versión imprimible*) y preparar **#2** (*tu auditoría de 3 días + prototipo casero < 50 Bs*).
