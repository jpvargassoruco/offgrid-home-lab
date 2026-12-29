# Handoff 001 — Bootstrap inicial de Off-Grid Home Lab

- **Fecha:** 2026-12-29
- **Rama:** `main`
- **Fase activa:** Fase 0 (Completada) → Fase 1 (Iniciando)
- **Issues creados:** `#1`, `#2`, `#3`, `#4`, `#5`, `#6`

---

## 1. Resumen ejecutivo (qué se logró)

- Se definió el nombre del proyecto (`offgrid-home-lab`) y se creó el nuevo directorio en `/home/kali/personal_dev/offgrid-home-lab` en reemplazo del directorio vacío `energia_renovable`.
- Se inicializó la plataforma bilingüe (ES/EN) con **Astro 7 + Starlight + Pagefind** usando **Node 24** (fijado en `.nvmrc`).
- Se implementó el sistema completo de gobernanza y continuidad entre sesiones: `ROADMAP.md`, `SESSION_STATE.md`, `AGENTS.md`, `docs/WORKFLOW.md`, `docs/handoffs/TEMPLATE.md` y 5 plantillas de GitHub Issues.
- Se creó la primera versión de la base de datos del compendio (`src/data/compendium.json`) con **12 fuentes gratuitas verificadas** en español e inglés, junto con el catálogo filtrable (`CompendiumCatalog.astro`).
- Se publicó el **Curso 01: Cocción sin Gas en el Llano Boliviano** (sílabo interactivo + Lección 01 completa + calculadora interactiva de reducción de GLP), la **Investigación 01** y la **Bitácora de Laboratorio**.
- Se creó el repositorio público `jpvargassoruco/offgrid-home-lab`, 11 etiquetas estructuradas, 6 GitHub Issues iniciales y el workflow de despliegue automático a **GitHub Pages**.

---

## 2. Archivos creados clave

- `astro.config.mjs`, `.nvmrc`, `.github/workflows/deploy.yml` — configuración Astro Starlight ES/EN y CI/CD gratuito.
- `ROADMAP.md`, `SESSION_STATE.md`, `AGENTS.md`, `docs/WORKFLOW.md`, `docs/handoffs/TEMPLATE.md` — documentación viva y protocolo de sesiones.
- `.github/ISSUE_TEMPLATE/*.yml` — plantillas para Investigación, Curso, Compendio, Laboratorio y Plataforma.
- `src/data/compendium.json` + `src/components/CompendiumCatalog.astro` — base de datos gratuita y buscador/filtro client-side.
- `src/components/CookingCalculator.astro` + `src/components/CourseProgress.astro` — simulador de reducción de GLP y tracker de progreso local.
- `src/content/docs/courses/cooking-offgrid/01-estrategia-hibrida-llano.mdx` y `src/content/docs/research/01-alternativas-glp-llano.md` — base de Fase 1 para Santa Cruz, Beni y Pando.

---

## 3. Decisiones tomadas (y por qué)

- **Decisión 1: Nombre `offgrid-home-lab`**
  - **Motivo:** Técnico, bilingüe y escalable (cubre cocción, solar FV, biogás, movilidad, agua y laboratorio práctico).
- **Decisión 2: Astro + Starlight + GitHub Pages (repo público)**
  - **Motivo:** Costo \$0, 100% estático/offline-friendly, búsqueda instantánea Pagefind, soporte i18n nativo y libertad para incluir calculadoras interactivas.
- **Decisión 3: Node 24 fijado en `.nvmrc` y GitHub Actions**
  - **Motivo:** Astro 7 / `create-astro@5.3.3` requiere Node >= 22.23; el entorno local ya cuenta con Node `v24.24.0` en `nvm`.
- **Decisión 4: Priorizar estrategia híbrida de cocción para el Llano (Casa con patio)**
  - **Motivo:** El Llano tiene alta insolación en época seca y calor ideal (25–35 °C) para biogás, pero semanas lluviosas de noviembre a marzo obligan a combinar olla bruja + solar + respaldo independiente del clima (estufa cohete/TLUD o biogás).

---

## 4. Estado de verificación

- [x] `npm run build` exitoso con Node 24 (17 páginas + índice Pagefind)
- [x] Repositorio `jpvargassoruco/offgrid-home-lab` creado con 11 labels y 6 issues (`#1`–`#6`)
- [x] Push inicial a `main` y activación de GitHub Pages por workflow

---

## 5. Pendientes / Notas de transición

- El workspace del IDE estaba abierto en `/home/kali/personal_dev/energia_renovable` (vacío). Al abrir la próxima sesión, abrir directamente `/home/kali/personal_dev/offgrid-home-lab` y eliminar la carpeta vacía `energia_renovable`.
- Configurar opcionalmente un tablero Kanban en **GitHub Projects** vinculado a los issues `#1`–`#6`.

---

## 6. Cómo retomar la próxima sesión (Paso exacto)

1. Abrir el workspace en `/home/kali/personal_dev/offgrid-home-lab`.
2. Leer `SESSION_STATE.md` y revisar `gh issue list --state open`.
3. **Primer paso sugerido:** Atacar el issue **#1** (*Lección 02: Olla Bruja y seguridad alimentaria*) y preparar **#2** (*Auditoría de GLP de 3 días + prototipo casero < 50 Bs*).

### Prompt sugerido para iniciar la siguiente sesión

> "Retomemos `offgrid-home-lab` leyendo `SESSION_STATE.md` y `docs/handoffs/001-bootstrap-proyecto.md`. Hoy trabajemos en el issue `#1` (Lección 02: Olla Bruja) y preparemos la guía práctica para `#2`."
