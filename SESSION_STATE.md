# SESSION_STATE.md — Estado Vivo del Proyecto

> **Última actualización:** 2026-12-29 · **Último handoff:** [`docs/handoffs/010-recetario-50-platos-olla-bruja.md`](./docs/handoffs/010-recetario-50-platos-olla-bruja.md)

## 1. Identidad y contexto fijado

- **Directorio local:** `/home/kali/personal_dev/offgrid-home-lab`
- **Repositorio GitHub:** `https://github.com/jpvargassoruco/offgrid-home-lab` (público)
- **Sitio web (GitHub Pages):** `https://jpvargassoruco.github.io/offgrid-home-lab/`
- **Stack:** Astro 7 + Starlight (bilingüe ES/EN) + Pagefind offline + GitHub Actions · **Node 24** (`.nvmrc`)
- **Contexto domiciliario:** Casa con patio o terraza en el **Llano / Trópico boliviano** (Santa Cruz, Beni, Pando)
- **Fase activa:** **Fase 1 (Cocción sin gas / GLP)** · Estándar **Nivel 0 + DIY + Modo Estudio + PDF Limpio** activo

---

## 2. Qué ya está operativo hoy

- **Curso 01: Cocción sin Gas en el Llano Boliviano (4 de 6 lecciones publicadas):**
  - **Lección 01:** [Estrategia Híbrida de Cocción en el Llano](./src/content/docs/courses/cooking-offgrid/01-estrategia-hibrida-llano.mdx) (4 SVG + Calculadora de GLP + Mapa DIY).
  - **Lección 02:** [Olla Bruja (Retención Térmica) y Seguridad Alimentaria](./src/content/docs/courses/cooking-offgrid/02-olla-bruja-retencion-termica.mdx) (2 SVG térmicos + `HayboxPlanner` + **recetario interactivo/imprimible de 50 platos bolivianos** + protocolo `> 65 °C` y `LAB-002`).
  - **Lección 03:** [Cocinas y Hornos Solares para el Llano Boliviano](./src/content/docs/courses/cooking-offgrid/03-cocinas-hornos-solares-llano.mdx) (2 SVG geometría `11°–18° S` + `SolarCookerPlanner` + combo Solar+Olla Bruja + `LAB-004`).
  - **Lección 04:** [Estufas Cohete y TLUD sin Humo para Época de Lluvias](./src/content/docs/courses/cooking-offgrid/04-estufas-cohete-tlud-lluvias.mdx) (2 SVG combustión/humedad + `BiomassStovePlanner` + biocarbón + protocolo CO + `LAB-003`).
- **Investigaciones Técnicas (2 publicadas):**
  1. [01. Alternativas al GLP en el Llano](./src/content/docs/research/01-alternativas-glp-llano.md)
  2. [02. Estufa Cohete vs Gasificadora TLUD + Precios Locales (Dic 2026)](./src/content/docs/research/02-estufa-cohete-vs-tlud.mdx)
- **Biblioteca DIY 100% Offline e Imprimible (6 Guías completas con planos SVG acotados):**
  1. [Olla Bruja (< 50 Bs)](./src/content/docs/compendium/diy-olla-bruja.mdx)
  2. [Horno Solar de Doble Caja (< 250 Bs)](./src/content/docs/compendium/diy-horno-solar-caja.mdx)
  3. [Cocina Solar de Panel CooKit (< 30 Bs)](./src/content/docs/compendium/diy-cocina-solar-cookit.mdx)
  4. [Estufa Cohete de 16 Ladrillos (< 150 Bs)](./src/content/docs/compendium/diy-estufa-cohete-ladrillo.mdx)
  5. [Estufa Gasificadora TLUD de Doble Lata (< 120 Bs)](./src/content/docs/compendium/diy-estufa-tlud-latas.mdx)
  6. [Leñero Seco Tropical Compacto (< 180 Bs)](./src/content/docs/compendium/diy-lenero-seco-tropical.mdx)
- **Compendio honesto en 2 capas:** **9 recursos `✅ Disponible Offline (Local)`** + **14 enlaces `🌐 Enlace externo (Internet)`** verificados HTTP 200 (**23 recursos**).
- **Glosario Técnico A–Z 100% Offline e Imprimible:** **42 términos**.

---

## 3. Issues activos en GitHub (Backlog inmediato)

| Issue | Prioridad | Fase | Resumen |
| :--- | :--- | :--- | :--- |
| **#2** | Alta | Fase 1 | `[Lab]: LAB-001 y LAB-002 — Auditoría de GLP (3 días) y primer prototipo de Olla Bruja` |
| **#4** | Media | Fase 1 | `[Research]: Viabilidad real de biodigestor doméstico en clima cálido del Llano (25-35 °C)` *(+ Lección 05)* |
| **#5** | Media | Fase 2 | `[Compendium]: Ampliar catálogo a 30+ fuentes gratuitas (ES/EN) y agregar validador JSON en CI` |

*(Cerrados: **#1**, **#3**, **#6**, **#7**, **#8**, **#9**, **#10**).*

---

## 4. Siguiente paso exacto para la próxima sesión

1. Continuar en orden con el **Issue `#4` + Lección 05**: *Investigación 03 (Viabilidad numérica real de Biodigestor Doméstico en 25–35 °C del Llano)* + *Lección 05 (Biogás doméstico tropical + simulador kg orgánicos → minutos de llama)*.
2. Luego cerrar el Curso 01 con la **Lección 06** (*Cocción eléctrica eficiente + plan anual Seca vs Lluvias*) y avanzar con **#5** (*30+ fuentes en Compendio*) y **#2** (*mediciones reales en casa*).
