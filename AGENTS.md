# AGENTS.md — Protocolo de Trabajo para Sesiones

Este repositorio es un proyecto de largo aliento (2026–2028) orientado a **autosustentabilidad domiciliaria y energía off-grid en el Llano boliviano (Santa Cruz, Beni, Pando — casa con patio/terraza)**.

## 1. Al iniciar cualquier sesión (OBLIGATORIO)

Antes de proponer cambios o escribir código/contenido:

1. Lee [`SESSION_STATE.md`](./SESSION_STATE.md) para conocer el punto exacto actual.
2. Lee el último archivo en [`docs/handoffs/`](./docs/handoffs/) (el de mayor número).
3. Revisa [`ROADMAP.md`](./ROADMAP.md) y los issues abiertos en GitHub (`gh issue list --state open --limit 20`).
4. Confirma con el usuario el objetivo concreto de la sesión (idealmente vinculado a 1 o 2 GitHub Issues).

## 2. Regla Editorial "Nivel 0" — Autocontenido, DIY e Imprimible (OBLIGATORIO)

El usuario debe poder estudiar y construir **sin internet y sin abrir Google**:

- **Cero jerga sin explicar:** Todo término técnico o sigla (`GLP`, `TLUD`, `pirólisis`, `MPPT`, `LiFePO4`, etc.) DEBE existir en [`src/data/glossary.json`](./src/data/glossary.json) (lenguaje simple + analogía cotidiana + nota práctica para Bolivia + inglés) y enlazarse en las lecciones `.mdx` mediante `<Term id="..." />`.
- **Enfoque DIY práctico (Construcción paso a paso):** Siempre que una tecnología pueda fabricarse o adaptarse en casa, la lección o ficha DEBE incluir: **materiales locales (casa/ferretería en Bolivia)**, **medidas exactas**, **herramientas**, **pasos de armado**, **errores comunes** y **prueba de verificación/seguridad**.
- **Glosario de lección + Impresión para Biblioteca:** Cada lección y guía DIY `.mdx` debe incluir `<PrintButton />` al inicio y `<LessonGlossary ids={[...]} />` al final para que, al imprimir o guardar como PDF (`@media print` en `src/styles/print.css`), todas las definiciones se expandan automáticamente en papel.
- **Visuales locales 100% offline:** Prioriza **diagramas técnicos en SVG locales** (`src/components/diagrams/`) y fotos propias comprimidas en WebP (`src/assets/`). **Nunca** hagas que una lección dependa de videos incrustados de YouTube/Vimeo.

## 3. Regla estricta del Compendio (`src/data/compendium.json`)

- **Honestidad absoluta Offline vs Online:**
  - Solo los recursos integrados dentro de este repositorio (`isInternal: true`) pueden llevar `availability: "offline-local"` (`✅ Disponible Offline (Local)`).
  - Todo sitio externo lleva `availability: "online-external"` (`🌐 Enlace externo (Internet)`), indicando con transparencia que sirve para profundizar cuando hay internet.
- **Cero portadas genéricas y cero links rotos:** Toda URL externa debe apuntar **directamente al artículo, manual o PDF del tema** y haber sido verificada con HTTP 200 ejecutando `npm run check:links` antes de hacer commit.

## 4. Reglas técnicas y de contexto

- **Contexto geográfico y climático:** Todas las recomendaciones prácticas deben considerar el clima cálido y húmedo del **Llano/Trópico boliviano** (época seca con alta radiación solar, época de lluvias con nubosidad intensa, temperaturas de 25–38 °C ideales para biodigestión mesofílica pero exigentes para ventilación de baterías LiFePO4, y casa con patio/terraza).
- **Costo \$0 y resiliencia offline:** Prioriza soluciones estáticas/locales (Markdown/MDX, JSON, Astro components) sin dependencias pagas.
- **Bilingüe (ES/EN):** El idioma principal de estudio es Español (raíz `src/content/docs/`), con soporte en Inglés (`src/content/docs/en/`) y fuentes catalogadas en ambos idiomas en `src/data/compendium.json`.
- **Validación técnica:** Usa Node 24 (`nvm use 24` o `/home/kali/.nvm/versions/node/v24.24.0/bin`) y verifica siempre `npm run check:compendium` y `npm run build` antes de hacer commit/push.

## 5. Flujo con Git y GitHub Issues

- Vincula los commits y PRs a los issues (`Refs #N` o `Closes #N`).
- Usa mensajes de commit claros tipo Conventional Commits:
  - `docs(course): ...`
  - `docs(research): ...`
  - `data(compendium): ...`
  - `data(glossary): ...`
  - `feat(platform): ...`
  - `chore(handoff): ...`

## 6. Al cerrar cualquier sesión (Protocolo de Handoff)

Cuando el usuario pida cerrar sesión o terminar un bloque importante de trabajo:

1. Crea un nuevo handoff numerado en `docs/handoffs/NNN-titulo-corto.md` usando [`docs/handoffs/TEMPLATE.md`](./docs/handoffs/TEMPLATE.md).
2. Actualiza [`SESSION_STATE.md`](./SESSION_STATE.md) con el nuevo estado actual, issues activos y siguiente paso exacto.
3. Actualiza [`ROADMAP.md`](./ROADMAP.md) si se completó o ajustó algún hito.
4. Actualiza o cierra los GitHub Issues trabajados durante la sesión.
5. Verifica `npm run check:compendium && npm run build` y deja el repositorio limpio (commit + push si el usuario lo confirma).

## 7. Desarrollo con Astro

- Servidor local: `npm run dev` (o `npx astro dev --background`).
- Validador de compendio: `npm run check:compendium` (esquema) y `npm run check:links` (HTTP 200 en vivo).
- Build de producción: `npm run build`.
