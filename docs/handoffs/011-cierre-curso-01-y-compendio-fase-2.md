# Handoff 011 — Cierre del 100% del Curso 01 (Lecciones 05 y 06), Issue #4 (Biogás) e Issue #5 (Compendio 44+ y Archivo Offline)

- **Fecha:** 2026-12-29
- **Rama:** `main`
- **Fase activa:** **Fase 1 (Curso 01: 6/6 lecciones completas)** y **Fase 2 (Compendio 44 recursos + Archivo Offline 3-2-1)** completadas a nivel teórico/plataforma
- **Issues trabajados:** `#4` (resuelto y cerrado), `#5` (resuelto y cerrado)
- **Ejecución:** Orquestación en paralelo con 3 subagentes especializados sobre archivos disjuntos + integración y verificación centralizada.

---

## 1. Resumen ejecutivo (qué se logró)

### Bloque A — Biogás Doméstico en el Llano (Issue `#4` + Lección 05 + 7.ª Guía DIY)
- **Investigación 03 (`src/content/docs/research/03-viabilidad-biodigestor-llano.mdx`):** análisis numérico completo (`kg sustrato → litros biogás/día → minutos de llama`), ventaja mesofílica del Llano (`25–35 °C`, TRH `20–30 días` = volumen `2,5–3×` menor que el Altiplano, referencias RedBioLAC/Bolivia), tabla comparativa de 4 arquitecturas con precios fechados en Bolivia (Dic 2026 Bs/USD) y veredicto honesto para patio urbano (solo cocina) vs periurbano (co-digestión con estiércol).
- **7.ª Guía DIY 100% Offline (`src/content/docs/compendium/diy-biodigestor-tambor-200l.mdx`):** biodigestor experimental de tambor `200 L` (`< 350 Bs`) con plano SVG acotado (`drum-biodigester-diy`), filtro DIY de `H₂S` con viruta de hierro, trampa de agua / válvula de alivio a `15 cm H₂O`, gasómetro, adaptación segura de quemador (`1,5–2 mm` + malla arrestallamas) y protocolo de inoculación de 25 días.
- **Lección 05 (`src/content/docs/courses/cooking-offgrid/05-biogas-domestico-llano.mdx`):** Nivel 0 con simulador interactivo `BiogasCalculator.astro` (ambos escenarios urbano/periurbano + 3 climas de Bolivia), 2 SVGs (`BiogasDiagrams.astro`), dieta bacteriana, uso de biol + biocarbón y auditoría de 7 días (`LAB-005`).

### Bloque B — Cocción Eléctrica Eficiente y Plan Anual (Lección 06 — Cierre 100% Curso 01)
- **Lección 06 (`src/content/docs/courses/cooking-offgrid/06-coccion-electrica-y-plan-anual.mdx`):** distingue escenario con red eléctrica CRE/ENDE vs cortes/100% off-grid, compara eficiencia térmica real (Olla de Presión Eléctrica `85%+` vs Inducción `80–85%` vs Resistencia `65%` vs GLP `40–45%`), explica potencia pico (`W`) vs energía (`kWh`) e inversor de onda pura `220 V / 50 Hz`, presenta la Matriz Estacional de 12 meses para el Llano y el proyecto final de preparación para el **Simulacro de 7 días sin GLP**.
- **Visuales e interactivo:** `ElectricAnnualDiagrams.astro` (`cooking-efficiency-compare` y `llano-annual-matrix`) + `AnnualCookingPlanner.astro` (calculadora eléctrica CRE/ENDE vs LiFePO4 + generador de plan Seca vs Lluvias).

### Bloque C — Compendio 44 Recursos Verificados y Guía de Archivo Offline (Issue `#5`)
- **Compendio ampliado a 44 recursos (`src/data/compendium.json`):** **12 `✅ Disponible Offline (Local)`** + **32 `🌐 Enlace externo (Internet)`** verificados en vivo con **HTTP 200** (`npm run check:links`), agregando 18 nuevas fuentes gratuitas ES/EN (FAO Biogás PDF, FAO Captación Agua de Lluvia PDF, FAO Una Huerta para Todos PDF, MECS eCooking PDF, Energypedia SHS/Bolivia/Biogas, Low-Tech Solar/Velomobiles/Cargo Cycles, PVGIS Manual, Appropedia CooKit/SODIS/Filtros Cerámicos/Deshidratador Solar/EV).
- **Nuevas categorías activas:** añadidas `mobility` (*Movilidad sin gasolina*) y `water` (*Agua y Saneamiento*) en `CompendiumCatalog.astro` y `scripts/check-compendium.mjs` (que ahora además valida unicidad de URLs en CI).
- **Guía de Archivo Offline (`src/content/docs/compendium/guia-archivo-offline.mdx`):** carpeta física en papel (0 electricidad), copia local del repo/`dist/`, biblioteca priorizada de PDFs, Kiwix + archivos `.zim` y regla de respaldo `3-2-1`.

### Glosario y Navegación
- `src/data/glossary.json` ampliado de **42 a 52 términos** (+10 términos de biogás, seguridad `H₂S`, cocción eléctrica, matriz estacional, respaldo `3-2-1` y Kiwix).
- **Curso 01 habilitado 6/6 en `CourseProgress`** (`courses/cooking-offgrid/index.mdx` y versión EN), `ROADMAP.md` y `SESSION_STATE.md` actualizados.

---

## 2. Estado de verificación

- [x] `npm run check:compendium` (44 recursos válidos, IDs y URLs únicos)
- [x] `npm run check:links` (32/32 enlaces externos HTTP 200 en vivo)
- [x] `npm run build` exitoso con Node 24 (49 páginas generadas e indexadas con Pagefind)
- [x] Commit vinculado (`Closes #4`, `Closes #5`) publicado en `main`
