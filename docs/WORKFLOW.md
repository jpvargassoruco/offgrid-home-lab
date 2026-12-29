# Flujo de Trabajo, Handoffs y Recomendaciones Operativas

Este documento define **cómo organizamos y mantenemos vivo** `offgrid-home-lab` a lo largo de meses/años sin perder contexto entre sesiones.

---

## 1. Los 4 pilares de continuidad

| Artefacto | Ubicación | Función | Cuándo actualizarlo |
| :--- | :--- | :--- | :--- |
| **Hoja de Ruta** | `ROADMAP.md` | Visión estratégica 2026–2028 y checklist por fases. | Al cerrar hitos o redefinir prioridades. |
| **Estado de Sesión** | `SESSION_STATE.md` | Foto instantánea de dónde estamos hoy (para retomar en 30 segundos). | Al final de **cada** sesión de trabajo. |
| **Handoffs** | `docs/handoffs/NNN-slug.md` | Bitácora detallada de cierre de sesión (qué se hizo, decisiones, pendientes y prompt sugerido para la próxima sesión). | Al final de **cada** sesión relevante. |
| **GitHub Issues** | GitHub (`Issues` + `Labels`) | Unidad atómica de trabajo: investigaciones, lecciones, fuentes del compendio, experimentos y mejoras técnicas. | Al planear, avanzar o completar cualquier tarea. |

---

## 2. Ciclo recomendado de una sesión de trabajo

### Al abrir una sesión (2 minutos)
1. Abrir `SESSION_STATE.md` y el último `docs/handoffs/NNN-*.md`.
2. Ejecutar `gh issue list --state open` para ver el backlog priorizado.
3. Elegir **1 o 2 issues concretos** para la sesión (evitar abrir 5 frentes a la vez).

### Durante la sesión
1. Si es una mejora técnica o bloque grande, crear rama: `git checkout -b feat/issue-3-cooking-calc` o `course/lesson-02-haybox`.
2. Documentar fuentes nuevas directamente en `src/data/compendium.json`.
3. Validar siempre el sitio con `npm run build` antes de cerrar.
4. Referenciar issues en los commits:
   - `docs(course): add lesson 2 thermal retention cooking (Closes #3)`
   - `docs(research): compare biogas vs rocket stove in Santa Cruz (Refs #2)`
   - `data(compendium): add RedBioLAC and CIPCA manuals (Refs #4)`
   - `chore(handoff): add session 002 handoff and update state`

### Al cerrar una sesión (3 minutos — Clave para no perder impulso)
Puedes simplemente decirle al asistente: **"Cerramos sesión, genera el handoff y actualiza el estado"**. El protocolo automático hace:
1. Crear `docs/handoffs/NNN-resumen.md` usando `docs/handoffs/TEMPLATE.md`.
2. Actualizar `SESSION_STATE.md` con: qué quedó listo, qué issues siguen abiertos y el **siguiente paso exacto**.
3. Comentar o cerrar los GitHub Issues trabajados.
4. Verificar `npm run build` y hacer `git commit` + `git push`.

---

## 3. Taxonomía de Etiquetas (Labels) en GitHub Issues

Para filtrar rápidamente el backlog:

- **Por tipo (`type:*`):**
  - `type:research` — Investigación técnica y comparativa
  - `type:course` — Creación o mejora de lecciones y cursos
  - `type:compendium` — Curación de fuentes gratuitas y base de datos
  - `type:lab` — Experimento práctico o medición en casa/patio
  - `type:platform` — Mejoras en Astro, calculadoras, CI/CD o UX
- **Por fase (`phase:*`):**
  - `phase:0-foundation`, `phase:1-cooking`, `phase:2-compendium`, `phase:3-solar`, `phase:4-mobility-water`
- **Por prioridad (`priority:*`):**
  - `priority:high`, `priority:medium`, `priority:low`
- **Por idioma (`lang:*`):**
  - `lang:es`, `lang:en`, `lang:bilingual`

---

## 4. Recomendaciones adicionales de ingeniería y aprendizaje

1. **Tablero Kanban gratuito (GitHub Projects):**
   Crea un proyecto en GitHub vinculado a este repositorio con 4 columnas simples: `Backlog` → `En estudio / En curso` → `En práctica (Laboratorio)` → `Completado`. Es 100% gratis y se sincroniza directo con tus Issues.
2. **Registros de Decisión (ADRs) en `docs/adr/`:**
   Cuando tomes una decisión importante de compra o diseño (ej. *"Por qué elegí baterías LiFePO4 12V/24V en vez de plomo-ácido"* o *"Por qué priorizamos olla bruja + estufa cohete antes de biodigestor"*), anótala en un archivo corto `docs/adr/001-decision.md`. Te ahorra repetir investigaciones meses después.
3. **Respaldo Offline Real (Regla 3-2-1):**
   Si en 2027–2028 hay problemas de conectividad o energía, este repo es tu manual de supervivencia técnica:
   - Copia 1: GitHub (nube gratis).
   - Copia 2: Tu laptop (`/home/kali/personal_dev/offgrid-home-lab`).
   - Copia 3: Pendrive / celular (puedes guardar la carpeta compilada `dist/` + PDFs descargados y abrirlos sin internet).
4. **Regla 70/30 (Teoría vs Práctica):**
   Evita caer en "parálisis por análisis": por cada 2–3 sesiones de investigación o lectura de curso, programa **1 sesión de experimento práctico real** en el patio (aunque cueste 30 Bs, como probar una olla bruja con termómetro).
5. **Precios con fecha (Contexto Bolivia):**
   En Bolivia los precios en Bs y USD cambian rápido. Cada vez que anotes un precio en una investigación o ficha, incluye siempre **fecha, ciudad y tipo de cambio/moneda** (ej. `2026-12 | Santa Cruz | 150 Bs`).
6. **Validación automática de datos (CI):**
   En Fase 2 añadiremos un pequeño script Node en GitHub Actions que valide que `src/data/compendium.json` no tenga JSON inválido, duplicados ni campos faltantes antes de cada deploy.
