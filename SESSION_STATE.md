# SESSION_STATE.md — Estado Vivo del Proyecto

> **Última actualización:** 2026-12-29 · **Último handoff:** [`docs/handoffs/007-leccion-02-olla-bruja.md`](./docs/handoffs/007-leccion-02-olla-bruja.md)

## 1. Identidad y contexto fijado

- **Directorio local:** `/home/kali/personal_dev/offgrid-home-lab`
- **Repositorio GitHub:** `https://github.com/jpvargassoruco/offgrid-home-lab` (público)
- **Sitio web (GitHub Pages):** `https://jpvargassoruco.github.io/offgrid-home-lab/`
- **Stack:** Astro 7 + Starlight (bilingüe ES/EN) + Pagefind offline + GitHub Actions · **Node 24** (`.nvmrc`)
- **Contexto domiciliario:** Casa con patio o terraza en el **Llano / Trópico boliviano** (Santa Cruz, Beni, Pando)
- **Fase activa:** **Fase 1 (Cocción sin gas / GLP)** · Estándar **Nivel 0 + DIY + Modo Estudio + PDF Limpio** activo

---

## 2. Qué ya está operativo hoy

- **Curso 01: Cocción sin Gas en el Llano Boliviano (2 de 6 lecciones publicadas):**
  - **Lección 01:** [Estrategia Híbrida de Cocción en el Llano](./src/content/docs/courses/cooking-offgrid/01-estrategia-hibrida-llano.mdx) (4 diagramas SVG + Calculadora de GLP + Mapa DIY).
  - **Lección 02:** [Olla Bruja (Retención Térmica) y Seguridad Alimentaria](./src/content/docs/courses/cooking-offgrid/02-olla-bruja-retencion-termica.mdx) (2 diagramas SVG de fugas de calor y curva de enfriamiento + Planificador interactivo `HayboxPlanner` + tabla de 8 platos bolivianos + protocolo `> 65 °C` y fitohemaglutinina + práctica `LAB-002`).
- **Modo Estudio y UX Responsiva (Desktop + Móvil + PDF Biblioteca):**
  - Barra flotante en escritorio (`Alt+S`), expansión hasta `84rem`, tarjetas móviles sin scroll (`≤ 820px`) e impresión PDF sin palabras partidas (`8.6pt`).
- **Biblioteca DIY 100% Offline e Imprimible (4 Guías completas con planos SVG acotados):**
  1. [Olla Bruja (< 50 Bs)](./src/content/docs/compendium/diy-olla-bruja.mdx)
  2. [Horno Solar de Doble Caja (< 250 Bs)](./src/content/docs/compendium/diy-horno-solar-caja.mdx)
  3. [Estufa Cohete de 16 Ladrillos (< 150 Bs)](./src/content/docs/compendium/diy-estufa-cohete-ladrillo.mdx)
  4. [Estufa Gasificadora TLUD de Doble Lata (< 120 Bs)](./src/content/docs/compendium/diy-estufa-tlud-latas.mdx)
- **Compendio honesto en 2 capas:** **6 recursos `✅ Disponible Offline (Local)`** + **12 enlaces `🌐 Enlace externo (Internet)`** verificados HTTP 200.
- **Glosario Técnico A–Z 100% Offline e Imprimible:** **31 términos**.

---

## 3. Issues activos en GitHub (Backlog inmediato)

| Issue | Prioridad | Fase | Resumen |
| :--- | :--- | :--- | :--- |
| **#2** | Alta | Fase 1 | `[Lab]: LAB-001 y LAB-002 — Auditoría de GLP (3 días) y primer prototipo de Olla Bruja` |
| **#3** | Alta | Fase 1 | `[Research]: Comparativa técnica Estufa Cohete vs Gasificadora TLUD + precios locales en el Llano` *(Guías DIY publicadas)* |
| **#4** | Media | Fase 1 | `[Research]: Viabilidad real de biodigestor doméstico en clima cálido del Llano (25-35 °C)` |
| **#5** | Media | Fase 2 | `[Compendium]: Ampliar catálogo a 30+ fuentes gratuitas (ES/EN) y agregar validador JSON en CI` |
| **#6** | Media | Fase 1 | `[Course]: Curso 01 — Lección 03: Cocinas y hornos solares para latitudes tropicales de Bolivia` *(Guía DIY Horno Solar publicada)* |

*(Cerrados: **#1**, **#7**, **#8**, **#9**, **#10**).*

---

## 4. Siguiente paso exacto para la próxima sesión

1. Revisar en vivo la **Lección 02** (y su versión PDF imprimible) y probar el **Planificador Interactivo de Olla Bruja**.
2. Continuar con **#6** (*Curso 01 — Lección 03: Cocinas solares para el Llano + Guía DIY CooKit `< 30 Bs`*), **#3** (*Investigación Estufa Cohete vs TLUD + precios locales + Leñero Seco Tropical*) o registrar mediciones reales en **#2** (`LAB-001` / `LAB-002`).
