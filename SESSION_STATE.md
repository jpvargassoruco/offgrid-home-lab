# SESSION_STATE.md — Estado Vivo del Proyecto

> **Última actualización:** 2026-12-29 · **Último handoff:** [`docs/handoffs/001-bootstrap-proyecto.md`](./docs/handoffs/001-bootstrap-proyecto.md)

## 1. Identidad y contexto fijado

- **Directorio local:** `/home/kali/personal_dev/offgrid-home-lab`
- **Repositorio GitHub:** `https://github.com/jpvargassoruco/offgrid-home-lab` (público)
- **Sitio web (GitHub Pages):** `https://jpvargassoruco.github.io/offgrid-home-lab/`
- **Stack:** Astro 7 + Starlight (bilingüe ES/EN) + Pagefind offline + GitHub Actions · **Node 24** (`.nvmrc`)
- **Contexto domiciliario:** Casa con patio o terraza en el **Llano / Trópico boliviano** (Santa Cruz, Beni, Pando)
- **Fase activa:** **Fase 0 completada → Iniciando Fase 1 (Cocción sin gas / GLP)**

---

## 2. Qué ya está operativo hoy

- Plataforma bilingüe (ES raíz, EN `/en/`) compilando en < 2 s con búsqueda estática offline.
- **Compendio interactivo** (`src/data/compendium.json` + `CompendiumCatalog.astro`) con **12 fuentes gratuitas verificadas (ES/EN)** filtrables por categoría, idioma y texto.
- **Curso 01: Cocción sin Gas en el Llano Boliviano**:
  - Sílabo interactivo con progreso guardado en `localStorage` (`CourseProgress.astro`).
  - **Lección 01 publicada:** Estrategia híbrida para el Llano + **Calculadora interactiva de reducción de GLP** (`CookingCalculator.astro`).
- **Investigación 01 publicada:** Comparativa técnica y de costos de alternativas al GLP en el Llano boliviano.
- **Sistema de continuidad:** `ROADMAP.md`, `SESSION_STATE.md`, `AGENTS.md`, `docs/WORKFLOW.md`, `docs/handoffs/TEMPLATE.md`, 5 plantillas de GitHub Issues y 11 etiquetas configuradas.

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

---

## 4. Siguiente paso exacto para la próxima sesión

1. Abrir el proyecto en `/home/kali/personal_dev/offgrid-home-lab` (y eliminar la carpeta vacía antigua `/home/kali/personal_dev/energia_renovable` si aún existe).
2. Elegir entre:
   - **Opción A (Aprendizaje + Práctica rápida):** Trabajar **#1** (Lección 02: Olla Bruja) + preparar **#2** (tu auditoría de 3 días y primer prototipo de < 50 Bs).
   - **Opción B (Investigación técnica):** Trabajar **#3** (Estufa Cohete vs Gasificadora TLUD para patio tropical).
3. Al cerrar la siguiente sesión, generar `docs/handoffs/002-<slug>.md` y actualizar este archivo.
