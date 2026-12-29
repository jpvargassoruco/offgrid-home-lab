# SESSION_STATE.md — Estado Vivo del Proyecto

> **Última actualización:** 2026-12-29 · **Último handoff:** [`docs/handoffs/005-revision-frontend-responsivo.md`](./docs/handoffs/005-revision-frontend-responsivo.md)

## 1. Identidad y contexto fijado

- **Directorio local:** `/home/kali/personal_dev/offgrid-home-lab`
- **Repositorio GitHub:** `https://github.com/jpvargassoruco/offgrid-home-lab` (público)
- **Sitio web (GitHub Pages):** `https://jpvargassoruco.github.io/offgrid-home-lab/`
- **Stack:** Astro 7 + Starlight (bilingüe ES/EN) + Pagefind offline + GitHub Actions · **Node 24** (`.nvmrc`)
- **Contexto domiciliario:** Casa con patio o terraza en el **Llano / Trópico boliviano** (Santa Cruz, Beni, Pando)
- **Fase activa:** **Fase 1 (Cocción sin gas / GLP)** · Estándar **Nivel 0 + DIY + Responsivo sin scroll lateral** activo

---

## 2. Qué ya está operativo hoy

- **Diseño responsivo optimizado (Desktop + Móvil + Impresión PDF):**
  - En escritorio: `--sl-content-width` ampliado (`64–68rem`) y sidebars optimizados (`15.5–16rem`) para aprovechar el ancho útil + tablas al 100% sin scroll innecesario.
  - En móvil (`≤ 820px`): todas las tablas Markdown se transforman automáticamente en **tarjetas verticales con etiquetas de columna** (`data-label`), eliminando el scroll horizontal.
  - Popups `<Term />` en modo **bottom-sheet centrado** en móvil (`≤ 640px`) y grillas protegidas contra overflow.
- **Biblioteca DIY 100% Offline e Imprimible (4 Guías completas con planos SVG acotados):**
  1. [Olla Bruja (< 50 Bs)](./src/content/docs/compendium/diy-olla-bruja.mdx)
  2. [Horno Solar de Doble Caja (< 250 Bs)](./src/content/docs/compendium/diy-horno-solar-caja.mdx)
  3. [Estufa Cohete de 16 Ladrillos (< 150 Bs)](./src/content/docs/compendium/diy-estufa-cohete-ladrillo.mdx)
  4. [Estufa Gasificadora TLUD de Doble Lata (< 120 Bs)](./src/content/docs/compendium/diy-estufa-tlud-latas.mdx)
- **Compendio honesto en 2 capas:** **6 recursos `✅ Disponible Offline (Local)`** + **12 enlaces `🌐 Enlace externo (Internet)`** verificados HTTP 200.
- **Glosario Técnico A–Z 100% Offline e Imprimible:** **24 términos** con analogías cotidianas y notas para el Llano boliviano.

---

## 3. Issues activos en GitHub (Backlog inmediato)

| Issue | Prioridad | Fase | Resumen |
| :--- | :--- | :--- | :--- |
| **#1** | Alta | Fase 1 | `[Course]: Curso 01 — Lección 02: Olla Bruja (retención térmica) y seguridad alimentaria` |
| **#2** | Alta | Fase 1 | `[Lab]: LAB-001 y LAB-002 — Auditoría de GLP (3 días) y primer prototipo de Olla Bruja` |
| **#3** | Alta | Fase 1 | `[Research]: Comparativa técnica Estufa Cohete vs Gasificadora TLUD + precios locales en el Llano` *(Guías DIY publicadas)* |
| **#4** | Media | Fase 1 | `[Research]: Viabilidad real de biodigestor doméstico en clima cálido del Llano (25-35 °C)` |
| **#5** | Media | Fase 2 | `[Compendium]: Ampliar catálogo a 30+ fuentes gratuitas (ES/EN) y agregar validador JSON en CI` |
| **#6** | Media | Fase 1 | `[Course]: Curso 01 — Lección 03: Cocinas y hornos solares para latitudes tropicales de Bolivia` *(Guía DIY Horno Solar publicada)* |

*(Cerrados hoy: **#7** Glosario interactivo + SVG + Imprimible; **#8** Compendio honesto + Links HTTP 200 + Guía DIY Olla Bruja; **#9** Revisión UX frontend — ancho desktop y tablas responsivas en móvil).*

---

## 4. Siguiente paso exacto para la próxima sesión

1. Validar visualmente en celular y escritorio las páginas con tablas anchas (`Lección 01`, `Investigación 01`, `Roadmap` y `Guías DIY`).
2. Continuar con **#1** (*Lección 02 completa*), **#2** (*tu primer experimento real en casa*) o nuevas Guías DIY (ej. **Cocina Solar de Panel CooKit `< 30 Bs`** o **Leñero Seco Tropical**).
