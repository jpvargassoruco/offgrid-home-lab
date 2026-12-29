# Off-Grid Home Lab (Bolivia 2026–2028)

Compendio bilingüe (ES/EN), laboratorio de investigación y plataforma personal de cursos sobre **energías renovables, tecnologías off-grid y autosustentabilidad domiciliaria**, diseñado para prepararse ante posibles escenarios de desabastecimiento de combustibles (GLP/gasolina) en Bolivia hacia 2027–2028.

- **Contexto principal:** Casa con patio/terraza en el **Llano / Trópico boliviano** (Santa Cruz, Beni, Pando).
- **Sitio web (GitHub Pages):** `https://jpvargassoruco.github.io/offgrid-home-lab/`
- **Costo de infraestructura:** \$0 (GitHub + Astro Starlight + GitHub Pages + búsqueda estática Pagefind).
- **Filosofía:** *Local-first* y utilizable sin conexión (todo el conocimiento vive en Markdown y JSON dentro de este repositorio).

---

## Navegación rápida del repositorio

| Documento / Carpeta | Propósito |
| :--- | :--- |
| [`ROADMAP.md`](./ROADMAP.md) | Hoja de ruta maestra por fases (2026–2028). |
| [`SESSION_STATE.md`](./SESSION_STATE.md) | Estado vivo del proyecto para retomar cualquier sesión en 30 segundos. |
| [`docs/handoffs/`](./docs/handoffs/) | Handoffs numerados al cierre de cada sesión (incluye `TEMPLATE.md`). |
| [`docs/WORKFLOW.md`](./docs/WORKFLOW.md) | Reglas operativas: Issues, branches, commits, handoffs y recomendaciones. |
| [`AGENTS.md`](./AGENTS.md) | Protocolo para asistentes de IA al abrir y cerrar sesiones. |
| [`src/data/compendium.json`](./src/data/compendium.json) | Base de datos estructurada de fuentes abiertas y gratuitas (ES/EN). |
| [`src/content/docs/`](./src/content/docs/) | Contenido de cursos, compendio, investigaciones y bitácora (ES en raíz, EN en `/en/`). |

---

## Desarrollo local

Requiere **Node.js 24+** (definido en `.nvmrc`).

```bash
nvm use 24
npm install
npm run dev
```

Para validar el build de producción (el mismo que publica GitHub Pages):

```bash
npm run build
npm run preview
```

---

## Gestión con GitHub Issues

Todo cambio, investigación, nueva lección o fuente del compendio se documenta con **GitHub Issues** usando las plantillas en `.github/ISSUE_TEMPLATE/`:

```bash
gh issue list --state open
gh issue create --template research.yml
```
