# AGENTS.md — Protocolo de Trabajo para Sesiones

Este repositorio es un proyecto de largo aliento (2026–2028) orientado a **autosustentabilidad domiciliaria y energía off-grid en el Llano boliviano (Santa Cruz, Beni, Pando — casa con patio/terraza)**.

## 1. Al iniciar cualquier sesión (OBLIGATORIO)

Antes de proponer cambios o escribir código/contenido:

1. Lee [`SESSION_STATE.md`](./SESSION_STATE.md) para conocer el punto exacto actual.
2. Lee el último archivo en [`docs/handoffs/`](./docs/handoffs/) (el de mayor número).
3. Revisa [`ROADMAP.md`](./ROADMAP.md) y los issues abiertos en GitHub (`gh issue list --state open --limit 20`).
4. Confirma con el usuario el objetivo concreto de la sesión (idealmente vinculado a 1 o 2 GitHub Issues).

## 2. Reglas de contenido e ingeniería

- **Contexto geográfico y climático:** Todas las recomendaciones prácticas deben considerar el clima cálido y húmedo del **Llano/Trópico boliviano** (época seca con alta radiación solar, época de lluvias con nubosidad intensa, temperaturas de 25–38 °C ideales para biodigestión mesofílica pero exigentes para ventilación de baterías LiFePO4, y casa con patio/terraza).
- **Costo \$0 y resiliencia offline:** Prioriza soluciones estáticas/locales (Markdown, JSON, Astro components) sin dependencias pagas.
- **Bilingüe (ES/EN):** El idioma principal de estudio es Español (raíz `src/content/docs/`), con soporte en Inglés (`src/content/docs/en/`) y fuentes catalogadas en ambos idiomas en `src/data/compendium.json`.
- **Fuentes verificables:** Cuando agregues información técnica o manuales gratuitos, regístralos en `src/data/compendium.json` respetando el esquema existente.
- **Validación técnica:** Usa Node 24 (`nvm use 24` o `/home/kali/.nvm/versions/node/v24.24.0/bin`) y verifica siempre `npm run build` antes de hacer commit/push.

## 3. Flujo con Git y GitHub Issues

- Vincula los commits y PRs a los issues (`Refs #N` o `Closes #N`).
- Usa mensajes de commit claros tipo Conventional Commits:
  - `docs(course): ...`
  - `docs(research): ...`
  - `data(compendium): ...`
  - `feat(platform): ...`
  - `chore(handoff): ...`
- Para cambios medianos o grandes, crea una rama (`feat/...`, `research/...`, `course/...`) y abre un Pull Request si el usuario lo prefiere, o documenta el avance en el issue correspondiente.

## 4. Al cerrar cualquier sesión (Protocolo de Handoff)

Cuando el usuario pida cerrar sesión o terminar un bloque importante de trabajo:

1. Crea un nuevo handoff numerado en `docs/handoffs/NNN-titulo-corto.md` usando [`docs/handoffs/TEMPLATE.md`](./docs/handoffs/TEMPLATE.md).
2. Actualiza [`SESSION_STATE.md`](./SESSION_STATE.md) con el nuevo estado actual, issues activos y siguiente paso exacto.
3. Actualiza [`ROADMAP.md`](./ROADMAP.md) si se completó o ajustó algún hito.
4. Actualiza o cierra los GitHub Issues trabajados durante la sesión.
5. Verifica `npm run build` y deja el repositorio limpio (commit + push si el usuario lo confirma).

## 5. Desarrollo con Astro

- Servidor local: `npm run dev` (o `npx astro dev --background`).
- Build de producción: `npm run build`.
- Documentación de Astro: https://docs.astro.build y Starlight: https://starlight.astro.build
