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

## 2. Estándar de Contenido "Nivel 0" (100% Autocontenido Offline + Biblioteca Imprimible)

Para que los cursos sirvan realmente ante un corte de internet o suministro:

1. **Glosario centralizado (`src/data/glossary.json`):** Cada término técnico nuevo se registra con definición simple, analogía cotidiana, nota práctica para el Llano boliviano y equivalente en inglés.
2. **Popups interactivos (`<Term id="..." />`):** En cada lección `.mdx` se envuelven los términos técnicos para consultarlos en 1 clic sin salir de la lectura.
3. **Diagramas técnicos SVG locales (`src/components/diagrams/`):** Explican visualmente la anatomía y el funcionamiento físico con peso mínimo (5–30 KB), 100% offline y nítidos en impresión.
4. **Versión Imprimible para Biblioteca (`src/styles/print.css`, `<PrintButton />`, `<LessonGlossary />`):** Al imprimir o guardar como PDF (`Ctrl+P` o botón de impresión), se ocultan los menús web y se expanden automáticamente las definiciones del glosario de la lección o del Glosario A–Z completo.
5. **Videos externos:** Nunca como dependencia obligatoria; si hay un video muy valioso, solo como referencia opcional o guardado aparte en un pendrive (`offline-media/`, fuera de Git).

---

## 3. Ciclo recomendado de una sesión de trabajo

### Al abrir una sesión (2 minutos)
1. Abrir `SESSION_STATE.md` y el último `docs/handoffs/NNN-*.md`.
2. Ejecutar `gh issue list --state open` para ver el backlog priorizado.
3. Elegir **1 o 2 issues concretos** para la sesión (evitar abrir 5 frentes a la vez).

### Durante la sesión
1. Si es una mejora técnica o bloque grande, crear rama: `git checkout -b feat/issue-3-cooking-calc` o `course/lesson-02-haybox`.
2. Documentar términos nuevos en `src/data/glossary.json` y fuentes nuevas en `src/data/compendium.json`.
3. Validar siempre el sitio con `npm run build` antes de cerrar.
4. Referenciar issues en los commits (`Refs #N` o `Closes #N`).

### Al cerrar una sesión (3 minutos)
Puedes simplemente decir: **"Cerramos sesión, genera el handoff y actualiza el estado"**. El protocolo automático crea `docs/handoffs/NNN-resumen.md`, actualiza `SESSION_STATE.md` y `ROADMAP.md`, comenta/cierra issues y valida `npm run build`.

---

## 4. Taxonomía de Etiquetas (Labels) en GitHub Issues

- **Por tipo (`type:*`):** `type:research`, `type:course`, `type:compendium`, `type:lab`, `type:platform`
- **Por fase (`phase:*`):** `phase:1-cooking`, `phase:2-compendium`, `phase:3-solar`
- **Por prioridad (`priority:*`):** `priority:high`, `priority:medium`
- **Por idioma (`lang:*`):** `lang:bilingual`

---

## 5. Recomendaciones adicionales de ingeniería y aprendizaje

1. **Tablero Kanban gratuito (GitHub Projects):** Columnas `Backlog` → `En estudio / En curso` → `En práctica (Laboratorio)` → `Completado`.
2. **Registros de Decisión (ADRs) en `docs/adr/`:** Documenta decisiones de compra o diseño para no repetir investigaciones meses después.
3. **Respaldo Offline Real (Regla 3-2-1 + Biblioteca Física):**
   - Copia 1: GitHub (nube gratis).
   - Copia 2: Tu laptop (`/home/kali/personal_dev/offgrid-home-lab`) + PDFs generados con el botón de impresión.
   - Copia 3: Pendrive / carpeta impresa en papel con el Glosario A–Z y las lecciones clave.
4. **Regla 70/30 (Teoría vs Práctica):** Por cada 2–3 sesiones de estudio, programa **1 experimento real en patio** (ej. construir y medir la olla bruja).
5. **Precios con fecha (Contexto Bolivia):** Anota siempre `YYYY-MM | Ciudad | Monto en Bs y USD`.
