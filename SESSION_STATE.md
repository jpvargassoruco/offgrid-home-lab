# SESSION_STATE.md — Estado Vivo del Proyecto

> **Última actualización:** 2026-12-29 · **Último handoff:** [`docs/handoffs/011-cierre-curso-01-y-compendio-fase-2.md`](./docs/handoffs/011-cierre-curso-01-y-compendio-fase-2.md)

## 1. Identidad y contexto fijado

- **Directorio local:** `/home/kali/personal_dev/offgrid-home-lab`
- **Repositorio GitHub:** `https://github.com/jpvargassoruco/offgrid-home-lab` (público)
- **Sitio web (GitHub Pages):** `https://jpvargassoruco.github.io/offgrid-home-lab/`
- **Stack:** Astro 7 + Starlight (bilingüe ES/EN) + Pagefind offline + GitHub Actions · **Node 24** (`.nvmrc`)
- **Contexto domiciliario:** Casa con patio o terraza en el **Llano / Trópico boliviano** (Santa Cruz, Beni, Pando)
- **Hito alcanzado:** **Curso 01 (Fase 1) 100% publicado (6/6 lecciones)** + **Compendio Fase 2 operativo (44 recursos verificados + Guía Archivo Offline 3-2-1)**

---

## 2. Qué ya está operativo hoy

- **Curso 01: Cocción sin Gas en el Llano Boliviano (6 de 6 lecciones — 100% COMPLETO):**
  1. [01. Estrategia Híbrida de Cocción en el Llano](./src/content/docs/courses/cooking-offgrid/01-estrategia-hibrida-llano.mdx)
  2. [02. Olla Bruja (Retención Térmica) y Seguridad Alimentaria](./src/content/docs/courses/cooking-offgrid/02-olla-bruja-retencion-termica.mdx) *(incluye recetario interactivo/imprimible de 50 platos bolivianos)*
  3. [03. Cocinas y Hornos Solares para el Llano Boliviano](./src/content/docs/courses/cooking-offgrid/03-cocinas-hornos-solares-llano.mdx)
  4. [04. Estufas Cohete y TLUD sin Humo para Época de Lluvias](./src/content/docs/courses/cooking-offgrid/04-estufas-cohete-tlud-lluvias.mdx)
  5. [05. Biogás Doméstico en el Clima Cálido del Llano (25–35 °C)](./src/content/docs/courses/cooking-offgrid/05-biogas-domestico-llano.mdx)
  6. [06. Cocción Eléctrica Eficiente y Plan Anual (Seca vs Lluvias)](./src/content/docs/courses/cooking-offgrid/06-coccion-electrica-y-plan-anual.mdx)
- **Investigaciones Técnicas (3 publicadas):**
  1. [01. Alternativas al GLP en el Llano](./src/content/docs/research/01-alternativas-glp-llano.md)
  2. [02. Estufa Cohete vs Gasificadora TLUD + Precios Locales (Dic 2026)](./src/content/docs/research/02-estufa-cohete-vs-tlud.mdx)
  3. [03. Viabilidad Numérica de Biodigestor Doméstico en el Llano](./src/content/docs/research/03-viabilidad-biodigestor-llano.mdx)
- **Biblioteca DIY y Resiliencia 100% Offline e Imprimible (7 Guías DIY + Archivo Offline):**
  1. [Olla Bruja (< 50 Bs)](./src/content/docs/compendium/diy-olla-bruja.mdx)
  2. [Horno Solar de Doble Caja (< 250 Bs)](./src/content/docs/compendium/diy-horno-solar-caja.mdx)
  3. [Cocina Solar de Panel CooKit (< 30 Bs)](./src/content/docs/compendium/diy-cocina-solar-cookit.mdx)
  4. [Estufa Cohete de 16 Ladrillos (< 150 Bs)](./src/content/docs/compendium/diy-estufa-cohete-ladrillo.mdx)
  5. [Estufa Gasificadora TLUD de Doble Lata (< 120 Bs)](./src/content/docs/compendium/diy-estufa-tlud-latas.mdx)
  6. [Leñero Seco Tropical Compacto (< 180 Bs)](./src/content/docs/compendium/diy-lenero-seco-tropical.mdx)
  7. [Biodigestor Experimental de Tambor 200 L + Filtro H₂S (< 350 Bs)](./src/content/docs/compendium/diy-biodigestor-tambor-200l.mdx)
  8. [Guía de Archivo Offline, Kiwix (.zim) y Respaldo 3-2-1](./src/content/docs/compendium/guia-archivo-offline.mdx)
- **Compendio honesto en 2 capas (7 categorías):** **12 recursos `✅ Disponible Offline (Local)`** + **32 enlaces `🌐 Enlace externo (Internet)`** verificados HTTP 200 (**44 recursos totales**).
- **Glosario Técnico A–Z 100% Offline e Imprimible:** **52 términos**.

---

## 3. Issues activos en GitHub (Backlog inmediato)

| Issue | Prioridad | Fase | Resumen |
| :--- | :--- | :--- | :--- |
| **#2** | Alta | Fase 1 | `[Lab]: LAB-001 y LAB-002 — Auditoría de GLP (3 días) y primer prototipo de Olla Bruja` *(requiere mediciones reales en domicilio)* |

*(Cerrados: **#1**, **#3**, **#4**, **#5**, **#6**, **#7**, **#8**, **#9**, **#10**).*

---

## 4. Siguiente paso exacto para la próxima sesión

1. **Práctica real en casa (`Issue #2`):** registrar tus primeros datos reales de `LAB-001` (auditoría GLP) y `LAB-002` (curva térmica de Olla Bruja) en `src/content/docs/lab/`.
2. **Arrancar Fase 3 — Electricidad Solar Fotovoltaica Off-Grid por Fases:** crear los nuevos GitHub Issues de Fase 3 (Auditoría eléctrica del hogar, Investigación de radiación/costos/normativa AETN en Bolivia, **Curso 02: Electricidad Solar desde Cero** y Calculadora Solar por Fases).
