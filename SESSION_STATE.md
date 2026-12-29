# SESSION_STATE.md — Estado Vivo del Proyecto

> **Última actualización:** 2026-12-29 · **Último handoff:** [`docs/handoffs/008-leccion-03-cocinas-solares-cookit.md`](./docs/handoffs/008-leccion-03-cocinas-solares-cookit.md)

## 1. Identidad y contexto fijado

- **Directorio local:** `/home/kali/personal_dev/offgrid-home-lab`
- **Repositorio GitHub:** `https://github.com/jpvargassoruco/offgrid-home-lab` (público)
- **Sitio web (GitHub Pages):** `https://jpvargassoruco.github.io/offgrid-home-lab/`
- **Stack:** Astro 7 + Starlight (bilingüe ES/EN) + Pagefind offline + GitHub Actions · **Node 24** (`.nvmrc`)
- **Contexto domiciliario:** Casa con patio o terraza en el **Llano / Trópico boliviano** (Santa Cruz, Beni, Pando)
- **Fase activa:** **Fase 1 (Cocción sin gas / GLP)** · Estándar **Nivel 0 + DIY + Modo Estudio + PDF Limpio** activo

---

## 2. Qué ya está operativo hoy

- **Curso 01: Cocción sin Gas en el Llano Boliviano (3 de 6 lecciones publicadas):**
  - **Lección 01:** [Estrategia Híbrida de Cocción en el Llano](./src/content/docs/courses/cooking-offgrid/01-estrategia-hibrida-llano.mdx) (4 SVG + Calculadora de GLP + Mapa DIY).
  - **Lección 02:** [Olla Bruja (Retención Térmica) y Seguridad Alimentaria](./src/content/docs/courses/cooking-offgrid/02-olla-bruja-retencion-termica.mdx) (2 SVG térmicos + `HayboxPlanner` + 8 platos + protocolo `> 65 °C` y `LAB-002`).
  - **Lección 03:** [Cocinas y Hornos Solares para el Llano Boliviano](./src/content/docs/courses/cooking-offgrid/03-cocinas-hornos-solares-llano.mdx) (2 SVG de geometría solar `11°–18° S` + `SolarCookerPlanner` + materiales locales + combo Solar+Olla Bruja + pasteurización 65 °C + `LAB-004`).
- **Modo Estudio y UX Responsiva (Desktop + Móvil + PDF Biblioteca):**
  - Barra flotante en escritorio (`Alt+S`), expansión hasta `84rem`, tarjetas móviles sin scroll (`≤ 820px`) e impresión PDF sin palabras partidas (`8.6pt`).
- **Biblioteca DIY 100% Offline e Imprimible (5 Guías completas con planos SVG acotados):**
  1. [Olla Bruja (< 50 Bs)](./src/content/docs/compendium/diy-olla-bruja.mdx)
  2. [Horno Solar de Doble Caja (< 250 Bs)](./src/content/docs/compendium/diy-horno-solar-caja.mdx)
  3. [Cocina Solar de Panel CooKit (< 30 Bs)](./src/content/docs/compendium/diy-cocina-solar-cookit.mdx)
  4. [Estufa Cohete de 16 Ladrillos (< 150 Bs)](./src/content/docs/compendium/diy-estufa-cohete-ladrillo.mdx)
  5. [Estufa Gasificadora TLUD de Doble Lata (< 120 Bs)](./src/content/docs/compendium/diy-estufa-tlud-latas.mdx)
- **Compendio honesto en 2 capas:** **7 recursos `✅ Disponible Offline (Local)`** + **12 enlaces `🌐 Enlace externo (Internet)`** verificados HTTP 200 (**19 recursos**).
- **Glosario Técnico A–Z 100% Offline e Imprimible:** **37 términos**.

---

## 3. Issues activos en GitHub (Backlog inmediato)

| Issue | Prioridad | Fase | Resumen |
| :--- | :--- | :--- | :--- |
| **#2** | Alta | Fase 1 | `[Lab]: LAB-001 y LAB-002 — Auditoría de GLP (3 días) y primer prototipo de Olla Bruja` |
| **#3** | Alta | Fase 1 | `[Research]: Comparativa técnica Estufa Cohete vs Gasificadora TLUD + precios locales en el Llano` *(Guías DIY publicadas)* |
| **#4** | Media | Fase 1 | `[Research]: Viabilidad real de biodigestor doméstico en clima cálido del Llano (25-35 °C)` |
| **#5** | Media | Fase 2 | `[Compendium]: Ampliar catálogo a 30+ fuentes gratuitas (ES/EN) y agregar validador JSON en CI` |

*(Cerrados: **#1**, **#6**, **#7**, **#8**, **#9**, **#10**).*

---

## 4. Siguiente paso exacto para la próxima sesión

1. Avanzar con el **Issue `#3`** (*Investigación 02: Estufa Cohete vs TLUD + precios locales en Bolivia + DIY Leñero Seco Tropical*) y la **Lección 04** (*Estufas Cohete y TLUD sin humo para días de lluvia*).
2. O profundizar en **#4** (*Viabilidad numérica real de biodigestor doméstico en el Llano*), **#5** (*Ampliar Compendio a 30+ recursos verificados*) o registrar mediciones reales en **#2** (`LAB-001` / `LAB-002`).
