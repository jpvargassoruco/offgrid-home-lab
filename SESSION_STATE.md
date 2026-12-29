# SESSION_STATE.md — Estado Vivo del Proyecto

> **Última actualización:** 2026-12-29 · **Último handoff:** [`docs/handoffs/004-guias-diy-horno-solar-cohete-tlud.md`](./docs/handoffs/004-guias-diy-horno-solar-cohete-tlud.md)

## 1. Identidad y contexto fijado

- **Directorio local:** `/home/kali/personal_dev/offgrid-home-lab`
- **Repositorio GitHub:** `https://github.com/jpvargassoruco/offgrid-home-lab` (público)
- **Sitio web (GitHub Pages):** `https://jpvargassoruco.github.io/offgrid-home-lab/`
- **Stack:** Astro 7 + Starlight (bilingüe ES/EN) + Pagefind offline + GitHub Actions · **Node 24** (`.nvmrc`)
- **Contexto domiciliario:** Casa con patio o terraza en el **Llano / Trópico boliviano** (Santa Cruz, Beni, Pando)
- **Fase activa:** **Fase 1 (Cocción sin gas / GLP)** · Estándar **Nivel 0 + DIY + Links Verificados** activo

---

## 2. Qué ya está operativo hoy

- **Biblioteca DIY 100% Offline e Imprimible (4 Guías completas con planos SVG acotados):**
  1. [Guía DIY: Olla Bruja (< 50 Bs)](./src/content/docs/compendium/diy-olla-bruja.mdx)
  2. [Guía DIY: Horno Solar de Doble Caja (< 250 Bs)](./src/content/docs/compendium/diy-horno-solar-caja.mdx)
  3. [Guía DIY: Estufa Cohete de 16 Ladrillos sin Soldadura (< 150 Bs)](./src/content/docs/compendium/diy-estufa-cohete-ladrillo.mdx)
  4. [Guía DIY: Estufa Gasificadora TLUD de Doble Lata (< 120 Bs)](./src/content/docs/compendium/diy-estufa-tlud-latas.mdx)
- **Compendio honesto en 2 capas** (`src/data/compendium.json` + `scripts/check-compendium.mjs`):
  - **6 recursos `✅ Disponible Offline (Local)`** (las 4 Guías DIY + Investigación 01 + Glosario A–Z).
  - **12 recursos `🌐 Enlace externo (Internet)`** verificados con HTTP 200 directo al tema/manual exacto.
- **Glosario Técnico A–Z 100% Offline e Imprimible** (`src/data/glossary.json`) ampliado a **24 términos** (popups `<Term />` + versión Biblioteca PDF).
- **Curso 01 — Lección 01:** 100% autocontenida con los 4 enlaces directos a las Guías DIY offline.

---

## 3. Issues activos en GitHub (Backlog inmediato)

| Issue | Prioridad | Fase | Resumen |
| :--- | :--- | :--- | :--- |
| **#1** | Alta | Fase 1 | `[Course]: Curso 01 — Lección 02: Olla Bruja (retención térmica) y seguridad alimentaria` |
| **#2** | Alta | Fase 1 | `[Lab]: LAB-001 y LAB-002 — Auditoría de GLP (3 días) y primer prototipo de Olla Bruja` |
| **#3** | Alta | Fase 1 | `[Research]: Comparativa técnica Estufa Cohete vs Gasificadora TLUD + precios locales en el Llano` *(Guías DIY ya publicadas; falta análisis comparativo + precios locales)* |
| **#4** | Media | Fase 1 | `[Research]: Viabilidad real de biodigestor doméstico en clima cálido del Llano (25-35 °C)` |
| **#5** | Media | Fase 2 | `[Compendium]: Ampliar catálogo a 30+ fuentes gratuitas (ES/EN) y agregar validador JSON en CI` |
| **#6** | Media | Fase 1 | `[Course]: Curso 01 — Lección 03: Cocinas y hornos solares para latitudes tropicales de Bolivia` *(Guía DIY Horno Solar ya publicada; falta completar Lección 03 con geometría/panel CooKit)* |

*(Cerrados hoy: **#7** Glosario interactivo + SVG + Imprimible; **#8** Compendio honesto + Links HTTP 200 + Guía DIY Olla Bruja).*

---

## 4. Siguiente paso exacto para la próxima sesión

1. Elegir entre:
   - **Opción A (Construcción práctica real — Issue #2):** Ejecutar tu primer prototipo de Olla Bruja (< 50 Bs) o Estufa Cohete de 16 ladrillos en el patio y registrar las mediciones en `src/content/docs/lab/`.
   - **Opción B (Seguir con el Curso 01 — Issue #1 o #3):** Redactar la **Lección 02 completa** (física térmica avanzada + ejercicios + quiz) o la **Investigación 02** comparando Cohete vs TLUD + diseño DIY de **Leñero seco tropical** / **Deshidratador solar DIY**.
   - **Opción C (Más Guías DIY Offline):** Guía DIY de **Cocina Solar de Panel tipo CooKit (< 30 Bs)** o **Leñero Seco Ventilado para el Trópico**.
