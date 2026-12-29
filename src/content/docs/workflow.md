---
title: Flujo de Trabajo, Handoffs e Issues
description: Cómo documentar investigaciones, cerrar sesiones limpiamente con handoffs y gestionar mejoras con GitHub Issues.
sidebar:
  order: 2
---

Para que un proyecto de preparación 2026–2028 no se quede abandonado tras las primeras semanas, usamos un flujo disciplinado y liviano basado en **4 artefactos**:

1. **`ROADMAP.md`** — Visión macro por fases y criterios de éxito.
2. **`SESSION_STATE.md`** — Foto actual del proyecto (qué quedó listo, issues activos y siguiente acción exacta).
3. **`docs/handoffs/NNN-slug.md`** — Registro de cierre de cada sesión, usando `docs/handoffs/TEMPLATE.md`, con el prompt listo para retomar sin perder contexto.
4. **GitHub Issues + Etiquetas** — Cada investigación, lección, fuente nueva o experimento en casa tiene un issue trazable.

---

## Protocolo de apertura y cierre de sesión

### Al iniciar una sesión
1. Lee `SESSION_STATE.md` y el último handoff en `docs/handoffs/`.
2. Lista los issues abiertos:
   ```bash
   gh issue list --state open
   ```
3. Selecciona **1 o 2 issues** concretos para la sesión.

### Al cerrar una sesión
1. Crea un nuevo handoff numerado (`docs/handoffs/NNN-slug.md`).
2. Actualiza `SESSION_STATE.md` y marca hitos completados en `ROADMAP.md`.
3. Comenta o cierra los GitHub Issues trabajados.
4. Verifica el build local (`nvm use 24 && npm run build`) y haz push a GitHub (GitHub Actions publicará automáticamente los cambios en GitHub Pages).

---

## Recomendaciones clave de sostenibilidad del proyecto

- **Regla 70/30 (Teoría / Práctica):** Por cada 2–3 sesiones de estudio o investigación, haz 1 prueba física real en el patio y regístrala en la Bitácora de Laboratorio.
- **Tablero Kanban en GitHub Projects (gratis):** Agrupa tus issues en `Backlog` → `En curso` → `Prueba en Patio` → `Completado`.
- **Registros de Decisión (ADRs) en `docs/adr/`:** Documenta decisiones de compra/diseño (ej. tipo de batería o estufa) para no repetir investigaciones meses después.
- **Precios fechados:** En Bolivia, anota siempre `YYYY-MM | Ciudad | Monto en Bs y USD`.
- **Respaldo Offline 3-2-1:** Mantén copia en GitHub, en tu laptop y una exportación periódica de `dist/` + PDFs críticos en un pendrive.
