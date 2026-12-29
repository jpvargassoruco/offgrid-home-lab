# SESSION_STATE.md — Estado Vivo del Proyecto

> **Última actualización:** 2026-12-29 · **Último handoff:** [`docs/handoffs/003-compendio-honesto-y-diy.md`](./docs/handoffs/003-compendio-honesto-y-diy.md)

## 1. Identidad y contexto fijado

- **Directorio local:** `/home/kali/personal_dev/offgrid-home-lab`
- **Repositorio GitHub:** `https://github.com/jpvargassoruco/offgrid-home-lab` (público)
- **Sitio web (GitHub Pages):** `https://jpvargassoruco.github.io/offgrid-home-lab/`
- **Stack:** Astro 7 + Starlight (bilingüe ES/EN) + Pagefind offline + GitHub Actions · **Node 24** (`.nvmrc`)
- **Contexto domiciliario:** Casa con patio o terraza en el **Llano / Trópico boliviano** (Santa Cruz, Beni, Pando)
- **Fase activa:** **Fase 1 (Cocción sin gas / GLP)** · Estándar **Nivel 0 + DIY + Links Verificados** activo

---

## 2. Qué ya está operativo hoy

- **Compendio honesto en 2 capas** (`src/data/compendium.json` + `CompendiumCatalog.astro` + `scripts/check-compendium.mjs`):
  - **3 recursos `✅ Disponible Offline (Local)`:** Guía DIY Olla Bruja (`/compendium/diy-olla-bruja/`), Investigación 01 (`/research/01-alternativas-glp-llano/`) y Glosario A–Z (`/glossary/`).
  - **12 recursos `🌐 Enlace externo (Internet)`:** Todos son **enlaces profundos verificados HTTP 200** directo al tema/manual exacto (cero portadas genéricas, cero 404), con filtro dedicado por disponibilidad y fecha de verificación.
  - Validador automático integrado en CI (`npm run check:compendium`) y verificador HTTP en vivo (`npm run check:links`).
- **Curso 01: Cocción sin Gas en el Llano Boliviano**:
  - **Lección 01 (Nivel 0 + DIY):** 17 popups `<Term />`, 4 diagramas SVG, calculadora de GLP, **mapa DIY de materiales locales + mini-guía DIY de 15 minutos**, botón de impresión PDF y glosario auto-expandible.
- **Glosario Técnico A–Z 100% Offline e Imprimible** (`/glossary/` y `/en/glossary/`) con 19 términos.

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

*(Cerrados hoy: **#7** Glosario interactivo + SVG + Imprimible; **#8** Compendio honesto Offline/Online + Links verificados HTTP 200 + Guía DIY Olla Bruja).*

---

## 4. Siguiente paso exacto para la próxima sesión

1. Abrir el proyecto en `/home/kali/personal_dev/offgrid-home-lab`.
2. Probar el Compendio actualizado (filtro `Solo Offline (Local)` vs `Solo Externos (Internet)` y enlaces profundos) y la nueva **Guía DIY de Olla Bruja** (`/compendium/diy-olla-bruja/`).
3. Siguiente bloque sugerido: **Issue #3** (Investigación + Guía DIY local de **Estufa Cohete vs Gasificadora TLUD** para el patio en época de lluvias) o **Issue #6** (Lección 03 + Guía DIY de **Horno Solar de Caja**).
