# Handoff 003 — Compendio Honesto (Offline vs Enlaces Profundos Verificados) y Enfoque DIY

- **Fecha:** 2026-12-29
- **Rama:** `main`
- **Fase activa:** Fase 1 (Cocción sin Gas) + Calidad del Compendio
- **Issues trabajados:** `#8` (abierto y resuelto)

---

## 1. Resumen ejecutivo (qué se logró)

- Se corrigió la confusión de disponibilidad en el Compendio: se eliminó la etiqueta engañosa `Archivable offline` y se dividió honestamente en **`✅ Disponible Offline (Local)`** (guías integradas en el repo) y **`🌐 Enlace externo (Internet)`**, con un filtro nuevo dedicado.
- Se auditaron todas las URLs vía HTTP: se eliminaron los links rotos (`Portal:Solar_cooking` 404, `answers.practicalaction.org` caído, `PVGIS` temporalmente indisponible) y las portadas genéricas, reemplazándolos por **12 enlaces profundos verificados HTTP 200** directo al tema/manual exacto (incluyendo el manual completo de Biodigestores Tubulares en PDF en español de RedBioLAC/IKIAM y el Global Solar Atlas centrado en Santa Cruz, Bolivia).
- Se creó el validador automático `scripts/check-compendium.mjs` (`npm run check:compendium` integrado en CI y `npm run check:links` para pruebas HTTP 200 en vivo).
- Se añadió contenido **DIY de construcción paso a paso**: nueva guía local 100% offline e imprimible (`src/content/docs/compendium/diy-olla-bruja.mdx`) + sección DIY práctica con materiales locales y mini-guía de 15 minutos en la Lección 01.
- Se formalizaron en `AGENTS.md` la **Regla DIY Obligatoria** y la **Regla de Honestidad Offline/Online + Verificación HTTP 200**.

---

## 2. Archivos creados o modificados clave

- `src/data/compendium.json` — 3 recursos locales 100% offline + 12 enlaces profundos verificados HTTP 200.
- `src/components/CompendiumCatalog.astro` — badges honestos (`✅ Disponible Offline (Local)` vs `🌐 Enlace externo`), filtro de disponibilidad y fecha de verificación.
- `scripts/check-compendium.mjs` + `package.json` + `.github/workflows/deploy.yml` — validación de esquema y verificación HTTP 200.
- `src/content/docs/compendium/diy-olla-bruja.mdx` — primera Guía DIY completa 100% offline e imprimible (< 50 Bs).
- `src/content/docs/courses/cooking-offgrid/01-estrategia-hibrida-llano.mdx` — nueva Sección 6 DIY (mapa de materiales locales + mini-guía inmediata).
- `src/content/docs/compendium/index.mdx`, `src/content/docs/en/compendium/index.mdx`, `AGENTS.md`, `SESSION_STATE.md`.

---

## 3. Estado de verificación

- [x] `npm run check:compendium` (esquema válido)
- [x] `npm run check:links` (12/12 enlaces externos HTTP 200 en vivo)
- [x] `npm run build` exitoso con Node 24
- [x] Commit vinculado (`Closes #8`) publicado en `main`

---

## 4. Cómo retomar la próxima sesión

### Prompt sugerido para iniciar la siguiente sesión

> "Retomemos `offgrid-home-lab` leyendo `SESSION_STATE.md` y `docs/handoffs/003-compendio-honesto-y-diy.md`. Hoy trabajemos en el issue `#3` (Estufa Cohete vs Gasificadora TLUD con Guía DIY local 100% offline) o `#6` (Lección 03: Horno Solar de Caja DIY)."
