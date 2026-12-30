# Auditoría Integral Carbon 002 — Calidad de los 7 Cursos (Fases 0–5), Catálogo Ampliado Open-Source Verificado (`HTTP 200`) y Arquitectura del Pilar 7 / Curso 08: Salud y Primeros Auxilios en el Trópico Boliviano

- **Fecha:** 2026-12-30
- **Auditor / Arquitecto:** Gemini Carbon (High) — *Quality Auditor, Open-Source Curator & Curriculum Architect*
- **Alcance auditado:** Inspección completa en disco de `/home/kali/personal_dev/offgrid-home-lab` tras el cierre de la Fase 5 (**86 documentos `.mdx`/`.md`**, **7 Cursos Nivel 0 / 42 lecciones**, **5 Investigaciones Bolivia**, **19 Guías DIY Offline**, **14 Simuladores Astro**, **15 archivos de diagramas con 51 bloques `<svg>`**, **96 términos bilingües en `glossary.json`**, **61 recursos en `compendium.json`**, **16 PDFs en `pdf-library.json` (`184,62 MB`)**, hojas de estilo `custom.css`/`print.css`, compilación existente en `dist/` y paquete `flashdrive-dist/`) + verificación en vivo con `curl` (`HTTP 200`) de **40 nuevos recursos open-source** (repositorios GitHub/GitLab/Codeberg, paquetes Kiwix `.zim`, portales médicos comunitarios y manuales PDF `%PDF-`) + diseño curricular y ético completo del **Pilar 7 / Curso 08 (Salud Tropical)**.

---

## 1. Resumen Ejecutivo y Calificación Global (vs. Auditoría 001)

Desde la **Auditoría 001** (cuando solo existían el Curso 01, 3 investigaciones, 7 guías DIY y 52 términos), el repositorio experimentó una expansión masiva ejecutada con notable disciplina arquitectónica: **los 6 Pilares originales están completos al 100%** (42 lecciones, 19 guías DIY, 14 simuladores interactivos y 96 términos bilingües) manteniendo el repositorio Git ultraliviano (`< 10 MB`, `0` binarios en Git) y **cero enlaces internos rotos, cero IDs de `<Term />` huérfanos, cero tablas desbordadas (`> 6` columnas) y cero colisiones accidentales de `$` LaTeX** en los 86 archivos de contenido.

### Tablero Comparativo de Calidad (Auditoría 001 → Auditoría 002)

| Dimensión evaluada | Puntaje Aud. 001 | Puntaje Aud. 002 | Evolución | Diagnóstico ejecutivo basado en evidencia |
| :--- | :---: | :---: | :---: | :--- |
| **Calidad técnica y pedagógica (ES)** | 9,3 / 10 | **9,7 / 10** | `+0,4` | Las 42 lecciones y 19 guías DIY cumplen al 100% el estándar Nivel 0 (`<PrintButton />`, `<Term />`, `<LessonGlossary />`, precios Bolivia Dic 2026 y física rigurosa). Solo restan ajustes menores de sincronización de conteos y `roadmap.md`. |
| **Diseño Frontend, UX y Accesibilidad** | 8,7 / 10 | **9,4 / 10** | `+0,7` | Cerrados los hallazgos previos de Modo Estudio i18n, contraste WCAG AA oscuro (`.status-ok/.warn/.danger`), atenuación nocturna SVG, `aria-live="polite"` en los 14 simuladores y `data-pagefind-ignore`. Falta ampliar filtros de categorías/formatos en `CompendiumCatalog.astro`. |
| **Impresión / Biblioteca PDF (`@media print`)** | 8,2 / 10 | **9,3 / 10** | `+1,1` | `print.css` expande glosarios, fuerza visibilidad de tarjetas filtradas y limpia controles de los 14 simuladores. Queda un detalle P1: `#comp-count` y `#pdf-count` imprimen el conteo filtrado sobre la lista completa. |
| **Resiliencia Offline Real y FlashDrive** | 8,8 / 10 | **8,6 / 10** | `-0,2` *(Alerta P0)* | La arquitectura Git `< 10 MB` + Cloudflare R2 + `build-flashdrive.mjs` es excelente para los PDFs, pero se detectó un **bug P0 crítico de ruta base (`/offgrid-home-lab/`)** en `sitio-web/` del FlashDrive que rompe CSS/JS/links al servirlo localmente, más la brecha temática de **Salud Tropical**. |
| **Paridad Bilingüe (ES / EN)** | 5,4 / 10 | **7,8 / 10** | `+2,4` | Salto enorme en datos: `96/96` términos tienen `analogyEn` y `boliviaNoteEn` al 100%, `compendium.json` y `pdf-library.json` son 100% bilingües y `Course 01` tiene `<CourseProgress />`. Sin embargo, **`en/roadmap.md` quedó congelado en Fase 4** (P0) y faltan páginas índice `/en/courses/` para Cursos 02–07. |
| **CALIFICACIÓN GLOBAL PONDERADA** | **8,1 / 10** | **9,1 / 10** | **`+1,0`** | **Sobresaliente con 2 bloqueantes P0 puntuales** (fáciles de corregir en `< 30 min`) antes de ensamblar el **FlashDrive Maestro v2** e inaugurar el **Pilar 7 (Salud)**. |

### Verificación automatizada de integridad estructural (86 documentos)

- **Enlaces internos `/offgrid-home-lab/...` verificados contra disco:** `100%` válidos (`0` enlaces rotos).
- **Referencias `<Term id="..." />` y `<LessonGlossary ids={[...]} />`:** `100%` existentes en `src/data/glossary.json` (`0` IDs faltantes; `0` relaciones `related` huérfanas; `96/96` con `analogyEn` y `boliviaNoteEn`).
- **Cumplimiento Nivel 0 en las 42 lecciones, 19 guías DIY y 5 investigaciones:** `66/66` incluyen `<PrintButton />`, popups `<Term />` en el cuerpo y `<LessonGlossary />` auto-expandible al cierre.
- **Compacidad de tablas para impresión A4:** `0` tablas superan las 6 columnas en los 86 archivos.

---

## 2. Hallazgos P0 / P1 / P2 con Ruta Exacta y Acción Concreta

### Prioridad P0 — Bloqueantes antes de ensamblar el FlashDrive Maestro

#### `[P0-FLASH-01]` El sitio estático dentro del FlashDrive (`sitio-web/`) rompe CSS, calculadoras, Pagefind y enlaces internos por desfase con `base: '/offgrid-home-lab'`
- **Archivos afectados:**
  - `scripts/build-flashdrive.mjs` (**L473–476**, **L524–534**, **L612–616**)
  - `astro.config.mjs` (**L152**: `base: '/offgrid-home-lab'`)
  - Evidencia verificada en `dist/index.html` y `flashdrive-dist/sitio-web/`
- **Diagnóstico técnico exacto:**
  1. Al compilar con `base: '/offgrid-home-lab'`, Astro coloca `index.html`, `_astro/`, `courses/`, `compendium/` y `pagefind/` directamente en la raíz de `dist/`, pero **todas las rutas dentro del HTML compilado llevan el prefijo absoluto `/offgrid-home-lab/...`** (p. ej. `href="/offgrid-home-lab/_astro/common.DM1B4mHE.css"`).
  2. `scripts/build-flashdrive.mjs` (**L613–616**) copia `dist/` directamente en `<out>/sitio-web/` y luego indica en `ABRIR_OFFLINE.html` (**L475**) y `README_EMERGENCIA.txt` (**L528**) ejecutar:
     `python3 -m http.server 8080 --directory sitio-web` y abrir `http://localhost:8080/`.
  3. Al abrir `http://localhost:8080/`, el servidor busca `/offgrid-home-lab/_astro/...` dentro de `sitio-web/offgrid-home-lab/_astro/...` —carpeta que **no existe**—, devolviendo **`HTTP 404` en el 100% de los estilos CSS, scripts JS, buscador Pagefind y enlaces de cursos**.
- **Acción concreta:**
  - En `scripts/build-flashdrive.mjs` (**L613–616**), copiar `DIST_DIR` hacia `path.join(opts.outDir, 'sitio-web', 'offgrid-home-lab')` y escribir un archivo ultraligero `sitio-web/index.html` con redirección automática inmediata (`<meta http-equiv="refresh" content="0; url=/offgrid-home-lab/" />` + enlace clicable a `/offgrid-home-lab/`).
  - Con ese único cambio de ~12 líneas, tanto `python3 -m http.server 8080 --directory sitio-web` como `npx serve sitio-web` en `http://localhost:8080/` redirigen transparentemente a `http://localhost:8080/offgrid-home-lab/` y todo el sitio offline (CSS, SVGs, los 14 simuladores y Pagefind) funciona al 100% sin alterar el despliegue de GitHub Pages.

#### `[P0-ROADMAP-02]` `src/content/docs/en/roadmap.md` quedó congelado en Fase 4 y `src/content/docs/roadmap.md` conserva un paso obsoleto de "Inicio de Fase 3"
- **Archivos afectados:**
  - `src/content/docs/en/roadmap.md` (**L36–39**, **L59**)
  - `src/content/docs/roadmap.md` (**L36–37**, **L58**)
  - `ROADMAP.md` (**L48–52**)
- **Diagnóstico exacto:**
  1. En `src/content/docs/en/roadmap.md`: la fila de **Phase 2 (L36)** sigue diciendo `53+ verified resources` y `84 bilingual A–Z glossary terms` (son **61** y **96**); **Phase 4 (L38)** dice `Completed / Active ... (15 total)` (son **19 Guías DIY**); **Phase 5 (L39)** sigue figurando como **`Planned (Next)`** (contradiciendo la portada `src/content/docs/en/index.mdx` L28–40 que ya anuncia las Fases 0–5 completas y los 7 cursos); y **L59** ("Immediate Next Steps" #3) pide *"Launch Phase 5: Prepare Course 06 and Course 07"*.
  2. En `src/content/docs/roadmap.md` (ES): aunque la tabla marca Fases 0–5 completadas, **L36** dice `7 Guías DIY offline` (contexto Fase 1, pero sin aclarar las 19 totales), **L37** dice `57 recursos verificados + 84 términos` (igual que `ROADMAP.md` L48), y **L58** ("Próximos pasos inmediatos" #3) todavía ordena: **`Inicio de Fase 3 (Energía Solar FV + Agua Segura 365d): Avanzar con los Issues del Curso 02 y Curso 03`**.
- **Acción concreta:**
  - Actualizar `src/content/docs/en/roadmap.md`, `src/content/docs/roadmap.md` y `ROADMAP.md` con las métricas reales de cierre de Fase 5 (`7` cursos / `42` lecciones, `19` guías DIY, `61+` recursos, `96+` términos) y alinear los próximos pasos hacia la **Versión v2.1 (Pilar 7 Salud Tropical + Repositorios Open-Source + Simulacros Fase 6 + FlashDrive Maestro v2)**.

---

### Prioridad P1 — Calidad de Build, Taxonomía del Compendio, Impresión y Coherencia

#### `[P1-BUILD-03]` Warning `elixir-heex` de Shiki / Expressive Code durante el build provocado por el bloque ```` ```markdown ```` en `src/content/docs/lab/index.mdx`
- **Archivo afectado:** `src/content/docs/lab/index.mdx` (**L88–122**)
- **Causa raíz verificada en `@expressive-code/plugin-shiki` y `@shikijs/langs/dist/markdown.mjs`:**
  - La línea **L88** abre un bloque de código cercado con el identificador ```` ```markdown ````.
  - La gramática TextMate `markdown` de Shiki declara 59 lenguajes embebidos perezosos (`embeddedLangsLazy`, entre ellos `elixir`), cuya definición inyectada intenta resolver `elixir-heex` (ausente en el bundle estándar de Expressive Code), emitiendo en consola el warning: `The embedded language "elixir-heex" could not be found, so highlighting may be incomplete`. *(Nota: usar `md` produce el mismo warning porque es alias directo de `markdown` en Shiki).*
- **Acción concreta:** Cambiar la etiqueta de apertura en `src/content/docs/lab/index.mdx` (**L88**) de ```` ```markdown ```` a **```` ```text ````** (convención ya usada sin warnings en `src/content/docs/compendium/biblioteca-pdf.mdx` L86 y `guia-archivo-offline.mdx` L142). Conserva el recuadro monoespaciado y el botón de copiado con **0 warnings de compilación**.

#### `[P1-TAXON-04]` Taxonomía cerrada de 7 categorías en `CompendiumCatalog.astro` y `scripts/check-compendium.mjs` (sin Salud, Repositorios/Formatos, Alimentos, Vivienda ni Comunicaciones)
- **Archivos afectados:**
  - `src/components/CompendiumCatalog.astro` (**L10–19**, **L33–59**)
  - `src/components/PdfLibraryCatalog.astro` (**L13–23**)
  - `src/components/GlossaryDirectory.astro` (**L14–22**)
  - `scripts/check-compendium.mjs` (**L19**, **L91**)
  - `scripts/build-flashdrive.mjs` (**L35–55**)
- **Diagnóstico exacto:**
  1. `CompendiumCatalog.astro` y `check-compendium.mjs` solo aceptan las **7 categorías iniciales de Fase 1–2** (`cooking`, `biogas`, `solar`, `mobility`, `water`, `bolivia`, `resilience`). Como consecuencia, las guías DIY de **Alimentos** (`diy-deshidratador-solar-indirecto`, `diy-almacenamiento-hermetico-granos`), **Vivienda Bioclimática** (`diy-techo-ventilado-barrera-radiante`, `diy-cerramiento-surazo-mosquitera`) y **Comunicaciones** (`diy-nodo-solar-meshtastic-ip65`, `diy-kit-navegacion-offline-bolivia`) tuvieron que apilarse dentro de `resilience` (`13` ítems mezclados).
  2. No existe categoría/pilar **`health`** (*Salud y Primeros Auxilios* / *Health & First Aid*) en ninguno de los 3 catálogos ni en los 2 scripts CLI (`check-compendium.mjs` y `build-flashdrive.mjs`), ni existe un filtro por **Tipo de Recurso** para distinguir **Guías DIY Locales** vs. **Repositorios de Código/Hardware (`GitHub`/`GitLab`/`Codeberg`)** vs. **Archivos Kiwix `.zim`** vs. **Manuales PDF / Wikis**.
- **Acción concreta:**
  1. Habilitar el pilar/categoría **`health`** en `CompendiumCatalog.astro`, `PdfLibraryCatalog.astro`, `GlossaryDirectory.astro`, `scripts/check-compendium.mjs` y `scripts/build-flashdrive.mjs`.
  2. Añadir en `CompendiumCatalog.astro` y `check-compendium.mjs` las categorías faltantes de los pilares (`food`, `shelter`, `comms`, reclasificando allí las 6 guías DIY de Fases 4–5) y agregar un selector opcional `#comp-format` (`Todos los formatos`, `Guías DIY Locales`, `Repositorios Git / Software`, `Paquetes Kiwix .zim`, `Manuales PDF`, ` Portales / Wikis`) respaldado por un campo `"resourceType"` en `compendium.json`.

#### `[P1-PRINT-05]` Contadores filtrados (`#comp-count` y `#pdf-count`) imprimen cifras falsas en papel cuando hay un filtro activo
- **Archivos afectados:**
  - `src/components/CompendiumCatalog.astro` (**L33**, **L61**)
  - `src/components/PdfLibraryCatalog.astro` (**L164**)
  - `src/styles/print.css` (**L29–44**)
- **Diagnóstico exacto:**
  - En `@media print`, `src/styles/print.css` (**L105–107**) fuerza correctamente `.comp-card, .pdf-card { display: flex !important; }` para que siempre se imprima la biblioteca completa aunque el usuario haya filtrado la vista en pantalla.
  - Sin embargo, a diferencia de `GlossaryDirectory.astro` (**L47**, que sí tiene `class="gloss-count print-hide"`), los párrafos `#comp-count` (`CompendiumCatalog.astro` L61) y `#pdf-count` (`PdfLibraryCatalog.astro` L164) **no se ocultan al imprimir**. Si el usuario filtra 3 ítems y pulsa Imprimir, el PDF muestra las 61 fichas debajo de un subtítulo falso que dice *"Mostrando 3 de 61 recursos gratuitos"*. Además, `.calc-intro` en los simuladores sigue invitando en papel a *"pulsar los botones rápidos"* que `print.css` ya ocultó.
- **Acción concreta:** Agregar `print-hide` a `#comp-count` y `#pdf-count` (y a `.compendium-controls` en L33 por consistencia) e incluir `.comp-count, .pdf-count, .calc-intro` en el bloque `display: none !important` de `src/styles/print.css` (**L29–44**).

#### `[P1-SYNC-06]` `linkedPages` desactualizados en `pdf-library.json`, idioma del manual SODIS en `Curso 03 L05` y conteos rezagados en `Curso 01` y `Guía Archivo Offline`
- **Archivos afectados:**
  - `src/data/pdf-library.json` (**L125–362**) y `src/components/PdfLibraryCatalog.astro` (**L25–76**)
  - `src/content/docs/courses/water-offgrid/05-desinfeccion-hervido-wapi-sodis-cloro.mdx` (**L63**)
  - `src/content/docs/courses/cooking-offgrid/index.mdx` (**L81**)
  - `src/content/docs/compendium/guia-archivo-offline.mdx` (**L39**, **L142–151**)
- **Diagnóstico exacto:**
  1. **12 de los 16 PDFs** en `src/data/pdf-library.json` (GIZ Solar, NREL PV, FAO Lluvia, INTI UDDT, USDA Canning, CONAVI Bioclimática, CISA AUXFOG/NIFOG, UN-Habitat, FAO Huerta y Eawag SODIS) siguen apuntando en `"linkedPages"` a `/offgrid-home-lab/roadmap/` y `/offgrid-home-lab/compendium/` (marcadores temporales de Fase 2) en vez de enlazar a los **Cursos 02–07** y las **12 Guías DIY** creadas en Fases 3–5.
  2. En `05-desinfeccion-hervido-wapi-sodis-cloro.mdx` (**L63**) se afirma que el manual oficial SODIS disponible en `Biblioteca PDF Offline` está **en español**, cuando la entrada actual `eawag-sandec-sodis-manual-2016-en` (`pdf-library.json` L347) está en **inglés (`"en"`)**. *(En la Sección 4 de esta auditoría entregamos verificado `HTTP 200` el PDF oficial de Eawag SODIS en español `manual_s.pdf` de `3,22 MB` para cerrar esta brecha con precisión total).*
  3. `courses/cooking-offgrid/index.mdx` (**L81**) dice *"Compendio de 44 recursos gratuitos"* (son **61**), y `compendium/guia-archivo-offline.mdx` (**L39**) sigue recomendando imprimir solo *"Las 7 Guías DIY con planos SVG"* de Fase 1 (omitiendo las 12 guías DIY de electricidad solar, agua, conservación, UDDT, techo frío y Meshtastic) con un árbol de carpetas (**L142–151**) sin Saneamiento, Vivienda, Comunicaciones ni Salud.
- **Acción concreta:** Vincular `linkedPages` y `pageLabels` a los Cursos 02–07 reales, incorporar `eawag-sandec-guia-sodis-es.pdf` (`3,22 MB`) en `pdf-library.json`, y actualizar `cooking-offgrid/index.mdx` y `guia-archivo-offline.mdx` al inventario completo de 19+ guías DIY y 7 Pilares.

---

### Prioridad P2 — Mejoras de Paridad Bilingüe y Higiene de Datos / Validadores

#### `[P2-I18N-07]` Cadenas fijas en español dentro de `CourseProgress.astro` en `/en/` y falta de fichas índice `/en/courses/` para Cursos 02–07
- **Archivos afectados:**
  - `src/components/CourseProgress.astro` (**L18–19**, **L38**, **L45–46**, **L75**)
  - `src/content/docs/en/courses/cooking-offgrid/index.mdx` (**L18**) y `src/content/docs/en/index.mdx` (**L28**)
- **Diagnóstico exacto:** `CourseProgress.astro` no recibe `lang?: 'es' | 'en'`, por lo que en `/en/courses/cooking-offgrid/` renderiza textos en español (*"Tu progreso local en este curso"*, *"0 / 6 completadas"*, *"Guardado automáticamente..."*). Además, existen solo **5 páginas en `/en/`** frente a **81 en español**; al pulsar `Course 02` a `Course 07` o `PDF Library` desde `/en/index.mdx`, el lector inglés pierde el menú `/en/` sin una ficha resumen bilingüe equivalente a la de `Course 01`.
- **Acción concreta:** Añadir soporte `lang` en `CourseProgress.astro` y crear páginas resumen `/en/courses/<slug>/index.mdx` para Cursos 02–08 más `/en/compendium/biblioteca-pdf.mdx` (montando `<PdfLibraryCatalog lang="en" />`, que **ya** soporta inglés en su código).

#### `[P2-VALID-08]` Tres URLs antiguas `www.fao.org/3/...` en `compendium.json` y ausencia de chequeo `--live` sobre `pdf-library.json` en `scripts/check-compendium.mjs`
- **Archivos afectados:**
  - `src/data/compendium.json` (**L598**, **L623**, **L697**, **L715**, **L854**, **L1090**, **L1190**)
  - `scripts/check-compendium.mjs` (**L134–165**)
- **Diagnóstico exacto:** Las 3 entradas FAO en `compendium.json` (`as400s.pdf`, `i3247s.pdf`, `i3846s.pdf`) siguen apuntando a `https://www.fao.org/3/...` (triple redirección `301` hacia `openknowledge.fao.org`), 4 portales HTML conservan `"downloadablePdf": true`, y `npm run check:links` (`check-compendium.mjs --live`) valida los URLs externos de `compendium.json` pero **no verifica en vivo los `mirrorUrl` de `pdf-library.json`**.
- **Acción concreta:** Unificar las 3 URLs FAO en `compendium.json` con los bitstreams directos de `openknowledge.fao.org`, ajustar `"downloadablePdf": false` en páginas catálogo HTML y extender `check-compendium.mjs --live` para verificar `HTTP 200` + `Content-Type` en `pdf-library.json`.

---

## 3. Brecha de Salud y Diseño Curricular Completo del Pilar 7 / Curso 08

### 3.1 Evaluación Honesta: Prevención Indirecta Actual vs. Vacío Crítico en el Trópico

Hoy `offgrid-home-lab` posee una **excelente capa de prevención primaria ambiental** distribuida en los Cursos 01, 03, 04, 05 y 06:
- **Agua y enfermedades hídricas (Curso 03):** El tren multi-barrera (*first-flush* → BioSand/cerámica → hervido `1 min`, WAPI `65 °C`, SODIS o cloración medida `2 mg/L`) previene en origen la mayoría de diarreas bacterianas, virales y parasitarias.
- **Toxicología e inocuidad alimentaria (Cursos 01, 04 y 05):** Se cubren con rigor científico la inactivación de **fitohemaglutinina** en porotos (`15–20 min` hervor), la frontera `pH 4,6` y `116–121 °C` contra **botulismo** (*Clostridium botulinum*), el secado `< 12%` contra **aflatoxinas** hepáticas y la **Regla innegociable de 4–6 horas** en apagones contra toxinas termoestables (*S. aureus*, *B. cereus*).
- **Control físico de vectores y gases tóxicos (Cursos 01, 05 y 06):** El biofiltro subsuperficial de plátanos elimina charcos de *Aedes aegypti*, el baño seco UDDT corta el ciclo fecal-oral en terrenos inundables, las mallas `≤ 1 mm` bloquean insectos y el Curso 06 L04 prohíbe braseros interiores en *surazos* por riesgo letal de monóxido de carbono (`CO`).

**¿Qué falta críticamente?** Cuando la prevención primaria falla o ocurre un accidente físico en un barrio bloqueado o en una propiedad rural de **Santa Cruz, Beni o Pando** (donde lluvias torrenciales o crecidas dejan una finca a `3–12 horas` de un hospital), **la familia misma es el primer respondedor**. Hoy existe un vacío total en cinco frentes vitales:

1. **Botiquín modular tropical y estabilidad térmica (`35–40 °C` y `85% HR`):** Guardar antisépticos, vendas, sobres de SRO o analgésicos bajo un techo de calamina o en una guantera los degrada químicamente y humedece los blísteres en semanas.
2. **Deshidratación aguda y Sales de Rehidratación Oral (SRO estándar OMS):** Beber solo agua pura durante una diarrea intensa o vómitos no repone sodio/potasio ni activa el cotransporte intestinal sodio-glucosa; y preparar un suero casero "a ojo" con exceso de sal provoca hipernatremia peligrosa en niños.
3. **Trauma rural, hemorragias, quemaduras e infección cutánea acelerada:** Uso diario de machete, herramientas, fuego/vapor y techos exige dominar presión directa, irrigación abundante de heridas (en humedad del `85%` cualquier corte sucio desarrolla celulitis en `24–48 h`), manejo correcto de quemaduras (cero pasta dental/manteca) e inmovilización.
4. **Fiebres vectoriales del Llano (la trampa mortal de los AINEs en el dengue) y extremos térmicos:** En epidemias de **dengue** en el oriente boliviano, automedicarse con **ibuprofeno, aspirina, diclofenaco o inyecciones intramusculares** multiplica el riesgo de hemorragia grave justo cuando baja la fiebre (días `3 a 7`, fase crítica). Faltan también pautas claras de reconocimiento y prevención para **malaria** (Pando/norte de Beni), **chikungunya/zika**, **Chagas** (vinchuca y transmisión oral por jugos artesanales), **golpe de calor (`> 40 °C`)** e **hipotermia húmeda en *surazos* (`8–12 °C`)**.
5. **Accidentes ofídicos (*Bothrops* / yoperojobobo, cascabel, coral) y animales ponzoñosos:** En el campo persisten prácticas dañinas (**torniquetes, cortes, succión, hielo o kerosene**) que concentran el veneno proteolítico/hemotóxico de *Bothrops*, destruyen tejido y causan amputaciones o falla renal por demorar la llegada al **suero antiofídico**.

---

### 3.2 Sílabo Completo del Curso 08 (6 Lecciones Nivel 0 — `src/content/docs/courses/health-offgrid/`)

- **Título oficial:** *Curso 08 (Pilar 7): Salud Comunitaria, Primeros Auxilios y Prevención de Enfermedades en el Trópico Boliviano*
- **Doble escala integrada:** **Escala A (Casa Urbana / Periurbana)** orientada a autonomía de `72 h – 7 días` durante paros, epidemias de dengue o apagones; **Escala B (Propiedad en el Campo / Finca en Santa Cruz, Beni o Pando)** orientada a estabilización prehospitalaria prolongada y planificación de evacuación temprana.

| Archivo propuesto (`courses/health-offgrid/`) | Título y contenido técnico Nivel 0 | Conexión circular con otros cursos y Lab |
| :--- | :--- | :--- |
| **`index.mdx`** | **Introducción, Límites Éticos y Sílabo (`<CourseProgress courseId="health-offgrid" />`):** Alcance 100% prehospitalario, banner ético obligatorio, relación entre los 7 Pilares y mapa de emergencias frecuentes del Llano. | Conecta Cursos 01–07 + Biblioteca PDF Salud + WikiMed `.zim`. |
| **`01-botiquin-tropical-conservacion-y-limites-eticos.mdx`** | **Lección 01: Triaje `PAS`, Botiquín Modular (Escala A y B) y Conservación de Insumos a `35–40 °C`:** Regla *Proteger–Avisar–Socorrer*, inventario exacto con precios en Bolivia (Dic 2026) sin fármacos irresponsables, rotación PEPS semestral, degradación por calor/humedad y cómo mantener el botiquín a `< 26–28 °C` y `< 60% HR` usando física pasiva (Curso 06) o frío solar DC (`2–8 °C` para insulina/termolábiles, Curso 02). | **Curso 02** (frío DC) · **Curso 06** (cuarto fresco) · **`LAB-018`** (Auditoría térmica y armado de botiquín). |
| **`02-deshidratacion-diarreas-y-suero-oral-oms.mdx`** | **Lección 02: Diarreas Agudas, Deshidratación y Suero de Rehidratación Oral (`SRO` Estándar OMS):** Fisiología simple del transporte sodio-glucosa, evaluación de deshidratación en niños/adultos (sin signos vs. moderada vs. shock grave), preparación de sobres OMS de baja osmolaridad (`245 mOsm/L`), **fórmula casera exacta de emergencia (`1 L` agua segura + `6` cdtas. rasas de azúcar + `1/2` cdta. rasa de sal)**, Planes A y B OMS, rol del zinc pediátrico, nutrición durante la diarrea y señales rojas de evacuación. Monta **`<HealthRehydrationTriagePlanner />`**. | **Curso 03** (agua hervida/filtrada obligatoria para SRO) · **Curso 05** (*Tippy-Tap* y desinfección con lavandina). |
| **`03-hemorragias-heridas-quemaduras-y-fracturas.mdx`** | **Lección 03: Trauma Prehospitalario — Hemorragias (`C-ABCDE`), Heridas en Humedad Tropical, Quemaduras y Fracturas:** Presión directa firme, vendaje compresivo y uso estricto del torniquete de trauma **solo** en hemorragia arterial exanguinante de extremidad (diferenciándolo de su prohibición total en serpientes); lavado de heridas por **irrigación mecánica abundante** (`500–1.000 mL` de agua potable/salina con jeringa sin aguja) para prevenir infecciones en `85% HR`, signos de celulitis/tétanos; enfriamiento de quemaduras con agua limpia corriente `15–20 min` (cero hielo/cremas caseras) e inmovilización acolchada de fracturas. | **Curso 01** (seguridad con vapor EPC, Cohete y calamina) · **Guía DIY Camilla y Férulas**. |
| **`04-dengue-vectores-llano-golpe-calor-y-surazos.mdx`** | **Lección 04: Enfermedades Vectoriales del Llano (Dengue, Malaria, Chagas) y Estrés Térmico (Golpe de Calor vs. *Surazo*):** Curva bifásica del **dengue** (por qué las `24–48 h` tras caer la fiebre son las más peligrosas), **prohibición absoluta de ibuprofeno, aspirina, diclofenaco, naproxeno e inyecciones intramusculares**, hidratación oral temprana y las **7 señales de alarma OPS/OMS**; diferencias prácticas con chikungunya, zika, malaria amazónica (mosquiteros e identificación temprana) y **Chagas** (control de vinchuca en grietas/gallineros + higiene en jugos de fruta/caña/açaí); enfriamiento rápido en **golpe de calor (`> 40 °C`)** vs. abrigo seco en **hipotermia por *surazo***. | **Curso 05** (biofiltro cero *Aedes*) · **Curso 06** (mallas `≤ 1 mm`, trabajo temprano en techo y abrigo Sur). |
| **`05-mordeduras-serpientes-y-picaduras-ponzonosas.mdx`** | **Lección 05: Accidentes Ofídicos (*Bothrops* / Yoperojobobo, Cascabel, Coral) y Picaduras Ponzoñosas en Campo:** Prevención física en monte e inundaciones (botas caña alta, linterna nocturna, leñero elevado `20 cm` del Curso 01); protocolo prehospitalario OMS/OPS ante mordedura de serpiente (calmar/reposo para frenar absorción linfática, retirar anillos/calzado antes del edema, lavado suave con agua y jabón, inmovilización funcional holgada y **traslado urgente a hospital con suero antiofídico**); **Lista Roja de Prohibiciones Absolutas** (NUNCA torniquete, cortes, succión, hielo, electricidad ni brebajes); manejo de escorpiones, arañas (*Phoneutria*/*Loxosceles*), raya de río (inmersión en agua caliente tolerable `40–45 °C`) y **anafilaxia** por abejas africanizadas. | **Curso 01** (leñero elevado) · **Curso 06** (pilotes y desmalezado perimetral). |
| **`06-plan-evacuacion-medica-radio-y-simulacro-salud.mdx`** | **Lección 06: Plan Familiar de Evacuación Médica, Reporte por Radio (`MIST`) y Simulacro `LAB-019`:** Mapa de tiempos y rutas secas/alternas al centro de salud con capacidad resolutiva y stock de suero antiofídico (SEDES Santa Cruz / Beni / Pando), formato estándar de mensaje médico breve por **Meshtastic / VHF / HF o SOS satelital** (edad, mecanismo/síntoma principal, signos vitales básicos, coordenadas GPS y hora de inicio), ficha médica individual plastificada (alergias, grupo sanguíneo, medicación crónica) y protocolo de validación práctica **`LAB-019`**. | **Curso 07** (waypoints de hospitales en Organic Maps/OsmAnd, PACE y SOS satelital) · **`LAB-019`**. |

---

### 3.3 Tres Guías DIY / Listas Imprimibles Offline Propuestas (`src/content/docs/compendium/`)

1. **`diy-botiquin-tropical-isotermico-ip65.mdx` — *Guía DIY: Botiquín Modular Isotérmico IP65 contra Calor y Humedad (`~220–350 Bs` Escala A / `~550–850 Bs` Escala B)***
   - **Qué construye:** Revestimiento interno aislante reflectivo (espuma aluminizada `10 mm` + junta hermética EPDM + `2` sobres de sílica gel con indicador regenerables en horno solar/sartén + termómetro digital máx/mín) dentro de una caja rígida clara `IP65`, logrando amortiguar los picos vespertinos de `38 °C` y mantener humedad interna `< 50%`.
   - **Incluye:** Checklist imprimible de insumos por compartimentos (*1. Hemorragias y Trauma*, *2. Lavado e Infecciones*, *3. Rehidratación SRO y Fiebre*, *4. Instrumentos: termómetro digital, linterna frontal, tijera trauma, jeringas sin aguja 20–50 mL para irrigación*) y tabla de inspección cada 6 meses (enero y julio).
2. **`diy-tarjetas-emergencia-sro-dengue-ofidismo.mdx` — *Guía Imprimible: Estación Medidora de SRO + 4 Tarjetas Rojas Plastificadas de Pared (`< 40 Bs`)***
   - **Qué construye:** `4` láminas de alta legibilidad diseñadas en formato compacto listas para imprimir con `<PrintButton />` y plastificar (`~5 Bs` c/u) para colgar dentro de la puerta del botiquín y la cocina:
     - *Tarjeta 1:* Receta exacta SRO OMS (sobre `1 L` y rescate `6 : 1/2`), tabla de volúmenes por edad y signos de deshidratación.
     - *Tarjeta 2:* Dengue en el Llano — las **7 Señales de Alarma** (evacuación hoy) y **Lista Roja de Medicamentos Prohibidos (AINEs / Aspirina / IM)**.
     - *Tarjeta 3:* Accidente Ofídico y Anafilaxia — **5 pasos que salvan la vida** vs. **5 errores prohibidos** (cero torniquete/corte/succión).
     - *Tarjeta 4:* Plantilla familiar en blanco (hospitales de referencia con coordenadas GPS, teléfonos SEDES/ambulancia, frecuencia VHF/canal Meshtastic y guion de reporte médico de 6 líneas).
3. **`diy-camilla-improvisada-y-entablillado-campo.mdx` — *Guía DIY: Férulas Acolchadas e Inmovilización + Camilla Rural de 2 Varas (`< 80 Bs`)***
   - **Qué construye:** Planos SVG acotados para (a) fabricar y dejar pre-cortadas férulas modulares acolchadas (madera liviana/PVC/cartón doble + gomaespuma + venda elástica) verificando pulso distal antes y después, y (b) armar en `3 minutos` una camilla resistente (`> 120 kg`) con `2` largueros de madera dura/tacuara (`2,20 m × 4–5 cm`) y lona tubular, sacos de yute/polipropileno o `2–3` camisas de trabajo abotonadas con mangas invertidas, probándola con carga antes de levantar al paciente.

---

### 3.4 Diseño del Simulador Interactivo Seguro (`src/components/HealthRehydrationTriagePlanner.astro`)

Para garantizar **100% de utilidad práctica con 0% de riesgo iatrogénico**, el simulador reutilizará la arquitectura visual accesible y limpia de impresión (`.calc-box`, `.preset-bar`, `.calc-grid`, `.calc-result` con `aria-live="polite"`, clases `.status-ok/.status-warn/.status-danger`) dividida en **dos módulos estrictamente acotados a estándares públicos OMS/OPS**:

- **Módulo A — Calculadora OMS de Hidratación Oral (`SRO`) y Reserva de Agua Segura:**
  - *Entradas:* Perfil de la persona (`Lactante < 2 años`, `Niño 2–9 años`, `Adolescente / Adulto`, `Adulto Mayor` + peso aprox. en `kg`), situación (`Plan A OMS: diarrea sin signos de deshidratación`, `Plan B OMS inicial: sed intensa / deshidratación leve-moderada mientras se busca evaluación`, `Sudoración extrema / trabajo agrícola a 35–40 °C`) y presentación disponible (`Sobres SRO OMS estándar 1 L` vs. `Emergencia sin sobres: solución casera medida 6:1/2`).
  - *Salidas deterministas:* Mililitros recomendados según tablas oficiales OMS (`50–100 mL` o `100–200 mL` tras cada deposición líquida en Plan A; `weightKg × 75 mL` durante las primeras `4 horas` en Plan B supervisado), número de sobres SRO y litros de agua potable del Curso 03 requeridos para `24 h`, instrucciones exactas de preparación a pequeños sorbos con cuchara (si hay náuseas: `1 cucharadita cada 1–2 min`) y reloj de descarte obligatorio a las `24 horas` de preparado.
- **Módulo B — Verificador Prehospitalario de Banderas Rojas (Semáforo de Evacuación OMS/OPS):**
  - *Entradas (casillas de verificación de signos objetivos):* `(1)` Vómitos persistentes (`≥ 3` en 1 h) o incapacidad total de beber; `(2)` Letargo, confusión, desmayo o convulsiones; `(3)` Dolor abdominal intenso y continuo (especialmente al bajar la fiebre en dengue); `(4)` Sangrado de encías, nariz, vómito oscuro o heces negras/con sangre; `(5)` Mordedura de serpiente o dificultad para respirar / hinchazón de lengua-garganta; `(6)` Piel muy caliente (`> 40 °C`) con alteración mental (golpe de calor) o lactante pequeño con fiebre/ojos muy hundidos.
  - *Comportamiento de seguridad:* Si el usuario marca **una o más** banderas rojas, el módulo activa alerta roja inmediata (`status-danger`: **`EVACUACIÓN MÉDICA URGENTE — NO MANEJAR SOLO EN CASA`**), muestra las medidas de soporte vital seguro durante el traslado (posición lateral de seguridad si vomita/inconsciente, sorbos solo si está 100% consciente, enfriamiento externo en golpe de calor, inmovilización sin torniquete en ofidismo) y recuerda la prohibición de AINEs/aspirina.

---

### 3.5 Doce (12) Nuevos Términos Bilingües Sugeridos para `src/data/glossary.json` (`category: "health"`)

Todos diseñados siguiendo el esquema completo de 11 campos (`id`, `termEs`, `termEn`, `category`, `simpleEs`, `analogyEs`, `boliviaNoteEs`, `simpleEn`, `analogyEn`, `boliviaNoteEn`, `related`):

| # | `id` sugerido | `termEs` / `termEn` | Síntesis técnica Nivel 0 + Analogía + Nota Llano Boliviano |
| :---: | :--- | :--- | :--- |
| **1** | `suero-rehidratacion-oral-sro` | **Sales de Rehidratación Oral (SRO Baja Osmolaridad)** / *Oral Rehydration Salts (Low-Osmolarity ORS)* | Mezcla exacta de agua segura, glucosa y sales (`245 mOsm/L`) que activa la "bomba" intestinal sodio-glucosa para absorber líquido aun durante diarreas intensas. *Analogía:* la glucosa es la llave que abre la puerta de la célula intestinal para que entren el sodio y el agua. *Nota Bolivia:* los sobres SRO cuestan `~2–4 Bs` en cualquier farmacia o posta; usar siempre agua potabilizada (Curso 03) y descartar a las `24 h`. |
| **2** | `signos-alarma-dengue` | **Signos de Alarma del Dengue y Fase Crítica** / *Dengue Warning Signs & Critical Phase* | Señales clínicas (dolor abdominal intenso continuo, vómitos persistentes, sangrado de mucosas, letargo/irritabilidad) que aparecen típicamente cuando **baja la fiebre** (días 3 a 7) e indican fuga de plasma con riesgo de shock. *Analogía:* cuando cae la fiebre en el dengue no siempre terminó la tormenta; es el ojo del huracán que exige máxima vigilancia por 48 horas. *Nota Bolivia:* ante 1 solo signo de alarma en Santa Cruz, Beni o Pando, evacuar de inmediato a hospital para hidratación supervisada. |
| **3** | `aines-contraindicacion-dengue` | **AINEs (Ibuprofeno / Aspirina) y Riesgo Hemorrágico** / *NSAIDs & Dengue Hemorrhagic Risk* | Familia de medicamentos antiinflamatorios comunes (ibuprofeno, aspirina/AAS, diclofenaco, naproxeno, ketorolaco) que alteran la función de las plaquetas e irritan la mucosa gástrica, **estrictamente prohibidos** ante cualquier fiebre sospechosa de dengue. *Analogía:* si el dengue ya bajó tus plaquetas ("los ladrillos que tapan fugas"), tomar ibuprofeno o aspirina les quita además el cemento. *Nota Bolivia:* evitar las "tabletas compuestas antigripales" de venta libre sin leer ingredientes; para fiebre/dolor en zona endémica solo se emplea medios físicos tibios y paracetamol/acetaminofén en dosis seguras sin exceder el tope hepático. |
| **4** | `accidente-ofidico-bothrops` | **Accidente Ofídico y Suero Antiofídico** / *Snakebite Envenoming & Antivenom* | Envenenamiento por mordedura de serpiente venenosa (en el Llano principalmente *Bothrops* / yoperojobobo, cascabel y coral) cuyo **único tratamiento específico** es el suero antiofídico hospitalario. *Analogía:* poner un torniquete en una mordedura de yoperojobobo es como represar ácido corrosivo en un solo brazo: destruye el miembro y al soltarlo golpea de golpe al corazón y riñones. *Nota Bolivia:* prohibido torniquete, cortes o succión; mantener en reposo, quitar anillos/botas e ir directo al hospital de referencia del SEDES. |
| **5** | `golpe-de-calor-termorregulacion` | **Golpe de Calor vs. Agotamiento por Calor** / *Heatstroke vs. Heat Exhaustion* | Fallo grave de la termorregulación corporal (`> 40 °C` internos con confusión, mareo extremo o pérdida de conciencia) cuando el calor y la humedad alta (`> 75% HR`) impiden que el sudor evapore y enfríe el cuerpo. *Analogía:* es como el motor de un vehículo sin radiador subiendo a zona roja: necesita enfriamiento externo inmediato, no antipiréticos de fiebre. *Nota Bolivia:* riesgo crítico al trabajar en techos de calamina o desmalezar entre `11:00` y `15:30 h`; mover a sombra ventilada y enfriar activamente con agua fresca y abanico/ventilador. |
| **6** | `hipotermia-por-surazo` | **Hipotermia por Exposición Húmeda en Surazo** / *Wet-Cold Surazo Hypothermia* | Descenso peligroso de la temperatura corporal central (`< 35 °C`: escalofríos intensos que luego cesan, torpeza mental y de manos) causado por viento frío y ropa mojada incluso a `8–12 °C` ambientales. *Analogía:* el agua roba calor del cuerpo `25 veces` más rápido que el aire seco; estar mojado bajo viento Sur de `45 km/h` enfría como estar bajo cero en seco. *Nota Bolivia:* frecuente en niños, adultos mayores y trabajadores rurales sorprendidos por lluvias de *surazo* en Beni y Santa Cruz; quitar ropa húmeda, abrigar en seco bajo techo cerrado Sur (cero braseros adentro) y dar bebida tibia azucarada si está lúcido. |
| **7** | `presion-directa-hemorragia` | **Control de Hemorragias (Presión Directa y Torniquete de Trauma)** / *Hemorrhage Control (Direct Pressure & Trauma Tourniquet)* | Detención inmediata del sangrado externo comprimiendo firmemente la herida con gasas/tela limpia durante `≥ 10 min` sin levantar para "espiar"; reservando el torniquete comercial ancho (`≥ 3,8 cm`) **únicamente** para sangrado arterial masivo de brazo/pierna que amenaza la vida en minutos. *Analogía:* cierra la tubería rota apretando directo sobre la fuga; solo cierras la llave maestra del ramal (torniquete) si el chorro arterial no cede y la vida corre peligro inmediato. *Nota Bolivia:* esencial en fincas donde se trabaja con machete o motosierra lejos de ambulancias; anotar siempre la hora exacta (`HH:MM`) si se coloca un torniquete de trauma. |
| **8** | `irrigacion-heridas-tropical` | **Irrigación Mecánica de Heridas en Clima Húmedo** / *High-Volume Wound Irrigation in Humid Tropics* | Lavado profundo de un corte o raspón mediante un chorro continuo a presión moderada (`500–1.000 mL` de agua potable hervida/filtrada tibia o solución salina `0,9%` impulsada con jeringa de `20–50 mL` sin aguja) para arrastrar tierra y bacterias antes de cubrir con gasa estéril. *Analogía:**"la solución a la contaminación es la dilución"*: el chorro de agua limpia barre las bacterias mucho mejor que quemar la carne viva con alcohol puro. *Nota Bolivia:* en `80–90%` de humedad, no viertas alcohol ni agua oxigenada concentrada dentro de heridas profundas (dañan el tejido sano); lava con agua potable y jabón alrededor, irriga y vigila líneas rojas o pus cada `12 h`. |
| **9** | `anafilaxia-adrenalina` | **Anafilaxia (Reacción Alérgica Grave)** / *Anaphylaxis (Severe Allergic Reaction)* | Reacción alérgica sistémica explosiva (tras picaduras de abejas/avispas, hormigas como la *buna/tucandera*, alimentos o fármacos) que en minutos provoca ronchas generalizadas, hinchazón de labios/lengua, silbido al respirar y caída brusca de presión arterial. *Analogía:* el sistema inmune dispara todas las alarmas a la vez, cerrando los bronquios y dilatando los vasos sanguíneos. *Nota Bolivia:* riesgo real con enjambres de abejas africanizadas en el campo cruceño y beniano; si la persona tiene alergia grave conocida debe contar con adrenalina (epinefrina) prescrita por su médico y evacuación inmediata. |
| **10** | `estabilidad-termica-botiquin` | **Estabilidad Térmica de Medicamentos en el Trópico** / *Tropical Medication Thermal Stability* | Rango de temperatura y humedad (`típicamente 15–25 °C`, máx. `30 °C` en Zona Climática IVb OMS, y `< 60% HR`) fuera del cual los medicamentos, antisépticos y tiras reactivas pierden potencia o se descomponen. *Analogía:* igual que la leche o las semillas, las medicinas "se cocinan" en silencio dentro de un cuarto de calamina a `45 °C` aunque su fecha de vencimiento impresa diga 2028. *Nota Bolivia:* guardar siempre el botiquín en caja estanca aislada con sílica gel en la habitación más fresca y sombreada (muro Sur/Este interior), nunca en baño húmedo, cocina ni vehículo al sol. |
| **11** | `triaje-pas-cabcde` | **Protocolo PAS y Evaluación Primaria C-ABCDE** / *PAS & C-ABCDE Primary Assessment* | Orden universal de respuesta en emergencias: **P**roteger la escena (no sumarse como segunda víctima por cables, humo, serpiente o tránsito), **A**visar con datos claros y **S**ocorrer siguiendo la prioridad vital: **C**ontrol de hemorragia masiva → **A**brir vía aérea → **B**uena respiración → **C**irculación/shock → **D**éficit neurológico → **E**xposicón/temperatura. *Analogía:* es la lista de chequeo de cabina de un piloto: evita que los nervios te hagan curar un raspón vistoso mientras ignoras una vía aérea obstruida o un cable electrificado en el suelo. *Nota Bolivia:* ante tormentas eléctricas o cables caídos en calles inundadas, la "P" (Proteger/cortar energía) salva vidas antes de tocar al herido. |
| **12** | `chagas-vectorial-y-oral` | **Enfermedad de Chagas (Prevención Vectorial y Oral)** / *Chagas Disease (Vector & Oral Prevention)* | Infección parasitaria (*Trypanosoma cruzi*) transmitida por las heces de la **vinchuca** (chinche triatomina que anida en grietas de adobe/madera, techos de palma/motacú y gallineros pegados a la casa) y también **por vía oral** al consumir jugos artesanales contaminados con el insecto triturado o sus deyecciones. *Analogía:* sellar grietas y alejar el gallinero de los dormitorios le quita la casa a la vinchuca; lavar y pasteurizar frutas en zonas amazónicas bloquea la entrada silenciosa por la boca. *Nota Bolivia:* presente en valles, Chaco, Santa Cruz y focos de transmisión oral en la Amazonía boliviana (jugos de açaí/majo/caña sin lavado previo con agua segura e iluminación nocturna protegida sobre la molienda). |

---

### 3.6 Salvaguardas Éticas, Clínicas y Legales Estrictas (Innegociables)

Para mantener el estándar responsable de `offgrid-home-lab`, el **Curso 08**, sus **3 guías DIY** y su **simulador** deben cumplir 6 reglas editoriales explícitas (a incorporar también en `AGENTS.md` §4):

1. **Aviso clínico fijo al inicio de cada documento de Salud:** Declaración clara de que el material constituye **educación comunitaria de prevención y primeros auxilios prehospitalarios** basada en guías públicas (OMS/OPS, Hesperian, CICR/IFRC, MSF) y **no sustituye diagnóstico, receta ni atención médica o de enfermería profesional**.
2. **Cero prescripción de fármacos de receta controlada o antibióticos sistémicos:** Nunca indicar esquemas caseros de antibióticos orales/inyectables, corticoides ni antimaláricos sin diagnóstico (previene enmascaramiento de cuadros quirúrgicos como apendicitis, reacciones graves y resistencia bacteriana).
3. **Principio *"Primero no dañar"* en recuadros rojos de alta visibilidad:** Enfatizar con igual o mayor peso **qué está prohibido hacer** (cero AINEs/aspirina en sospecha de dengue; cero torniquete/corte/succión en ofidismo; cero provocar el vómito ante ingesta de hidrocarburos/cáusticos; cero ungüentos o hielo directo en quemaduras; cero braseros en dormitorios cerrados).
4. **Cero remedios caseros no probados sobre heridas o emergencias graves:** Desterrar explícitamente mitos locales peligrosos (aplicar café molido, telarañas, pasta dental, manteca, kerosene, gasolina o ajo sobre heridas/quemaduras/mordeduras).
5. **Enfoque en "Ventana de Evacuación Temprana":** En el campo del Llano boliviano, esperar a la medianoche bajo tormenta multiplica por `5×` el tiempo de traslado; cada lección cierra con una tabla objetiva de **Signos Amarillos (consultar en el día)** y **Signos Rojos (evacuar ahora mismo)**.
6. **Trazabilidad documental 100% abierta:** Cada protocolo numérico (fórmula SRO, dilución de hipoclorito, tiempo de enfriamiento de quemaduras, signos de alarma de dengue) debe citar su fuente institucional verificada en el Compendio o Biblioteca PDF.

---

## 4. Catálogo Ampliado Open-Source Verificado en Vivo (`HTTP 200` con `curl`)

Los **40 recursos** listados a continuación son **100% nuevos** (ninguno duplica los 61 ítems actuales de `compendium.json` ni los 16 PDFs actuales de `pdf-library.json`). **Todos fueron verificados en vivo el `2026-12-30` mediante `curl` en bash confirmando respuesta `HTTP 200`** (y en los 7 archivos `.pdf` directos, confirmando además `Content-Type: application/pdf`, cabecera binaria `%PDF-` y peso exacto en MB para integración inmediata con `scripts/sync-pdfs-r2.mjs` y `scripts/build-flashdrive.mjs`).

### A. Nuevos Manuales PDF Directos Verificados (`%PDF-` · `HTTP 200`) → Destino: `src/data/pdf-library.json` (+ Cloudflare R2 + FlashDrive)

*(Suman solo **`16,61 MB`** adicionales, elevando la Biblioteca PDF de 16 a **23 manuales verificados** con cobertura completa del nuevo Pilar `health` y cerrando el manual SODIS en español).*

| # | Nombre y Organización | Plataforma | Idioma | Pilar | Licencia | URL Exacta Verificada (`HTTP 200` + `%PDF-`) | Destino sugerido |
| :---: | :--- | :---: | :---: | :---: | :--- | :--- | :---: |
| **1** | **CICR (Cruz Roja Internacional):** *Primeros auxilios en conflictos armados y otras situaciones de violencia* (`3,63 MB`) | `PDF` | ES | `health` | Acceso Abierto Humanitario CICR (uso educativo no comercial) | `https://www.icrc.org/es/doc/assets/files/other/icrc_003_0870.pdf` | `pdf-library.json` (`core`) |
| **2** | **ICRC (International Red Cross):** *First Aid in Armed Conflicts and Other Situations of Violence* (`5,37 MB`) | `PDF` | EN | `health` | ICRC Humanitarian Open Access (non-commercial unmodified) | `https://www.icrc.org/eng/assets/files/other/icrc-002-0870.pdf` | `pdf-library.json` (`core`) |
| **3** | **US Dept. of the Army:** *TC 4-02.1 First Aid (Change 2, 120 págs.)* — Hemorragias, vía aérea, shock, fracturas, calor/frío y mordeduras (`1,55 MB`) | `PDF` | EN | `health` | Dominio Público (`17 U.S.C. § 105`) | `https://upload.wikimedia.org/wikipedia/commons/0/09/TC_4-02.1_First_Aid_%28Change_2%2C_ARN14135-TC_4-02.1-002-WEB-3%29.pdf` | `pdf-library.json` (`core`) |
| **4** | **US Army / Navy / Air Force:** *FM 4-25.11 First Aid (227 págs.)* — Manual clásico ilustrado de primeros auxilios de campo y transporte de heridos (`2,50 MB`) | `PDF` | EN | `health` | Dominio Público (`17 U.S.C. § 105`) | `https://upload.wikimedia.org/wikipedia/commons/0/01/FM_4-25.11_%28FM_21-11%29_First_Aid_%28Change_1%29.pdf` | `pdf-library.json` (`core`) |
| **5** | **US DOL / OSHA:** *Fundamentals of a Workplace First-Aid Program (OSHA 3317)* — Diseño y gestión de botiquines y respuesta inicial (`0,16 MB`) | `PDF` | EN | `health` | Dominio Público (`17 U.S.C. § 105`) | `https://www.osha.gov/sites/default/files/publications/OSHA3317first-aid.pdf` | `pdf-library.json` (`core`) |
| **6** | **US DOL / OSHA:** *Prevent Heat Illness at Work (OSHA 4305)* — Golpe de calor vs. agotamiento térmico y enfriamiento de emergencia (`0,18 MB`) | `PDF` | EN | `health` | Dominio Público (`17 U.S.C. § 105`) | `https://www.osha.gov/sites/default/files/publications/OSHA4305.pdf` | `pdf-library.json` (`core`) |
| **7** | **Eawag / Sandec:** *Desinfección Solar del Agua — Guía de Aplicación SODIS (Edición oficial en Español, 88 págs.)* (`3,22 MB`) | `PDF` | ES | `water` | Acceso Abierto Eawag / Sandec | `https://www.sodis.ch/methode/anwendung/ausbildungsmaterial/dokumente_material/manual_s.pdf` | `pdf-library.json` (`core`) |

---

### B. Salud Comunitaria, Primeros Auxilios y Archivos Médicos Kiwix (`.zim`) → Destino: `src/data/compendium.json`

| # | Nombre y Organización | Plataforma | Idioma | Pilar | Licencia | URL Exacta Verificada (`HTTP 200`) | Destino sugerido |
| :---: | :--- | :---: | :---: | :---: | :--- | :--- | :---: |
| **8** | **Hesperian Health Guides:** *El Nuevo Donde no hay doctor (Serie completa en Español)* | `Web` | ES | `health` | Hesperian Open Copyright (copia gratuita sin fines de lucro) | `https://es.hesperian.org/hhg/Donde_no_hay_doctor_Serie` | `compendium.json` |
| **9** | **Hesperian Health Guides:** *Nuevo Donde no hay doctor — Capítulo 3: Primeros auxilios* (hemorragias, shock, heridas, quemaduras, fracturas) | `Web` | ES | `health` | Hesperian Open Copyright (sin fines de lucro) | `https://es.hesperian.org/hhg/New_Where_There_Is_No_Doctor:Cap%C3%ADtulo_3:_Primeros_auxilios` | `compendium.json` |
| **10** | **Hesperian Health Guides:** *Nuevo Donde no hay doctor — Capítulo 15: Diarrea, deshidratación y Suero de Rehidratación Oral* | `Web` | ES | `health` | Hesperian Open Copyright (sin fines de lucro) | `https://es.hesperian.org/hhg/New_Where_There_Is_No_Doctor:Cap%C3%ADtulo_15:_El_dolor_de_barriga,_la_diarrea_y_las_lombrices_intestinales` | `compendium.json` |
| **11** | **Hesperian Health Guides:** *Calambres, agotamiento y golpe de calor (Primeros auxilios térmicos)* | `Web` | ES | `health` | Hesperian Open Copyright (sin fines de lucro) | `https://es.hesperian.org/hhg/New_Where_There_Is_No_Doctor:Calambres_y_agotamiento_por_calor` | `compendium.json` |
| **12** | **Hesperian Health Guides:** *Guía comunitaria para la salud ambiental* (control de mosquitos/dengue, agua segura, baños ecológicos y residuos) | `Web` | ES | `health` | Hesperian Open Copyright (sin fines de lucro) | `https://es.hesperian.org/hhg/Gu%C3%ADa_comunitaria_para_la_salud_ambiental` | `compendium.json` |
| **13** | **Hesperian Health Guides:** *New Where There Is No Doctor — Chapter 3: First Aid (English Edition)* | `Web` | EN | `health` | Hesperian Open Copyright (non-profit open sharing) | `https://en.hesperian.org/hhg/New_Where_There_Is_No_Doctor:Chapter_3:_First_Aid` | `compendium.json` |
| **14** | **Médicos Sin Fronteras (MSF):** *Guías Clínicas y Terapéuticas + Medicamentos Esenciales (Español + App Offline)* | `Web` | ES | `health` | Acceso Abierto Clínico Humanitario MSF | `https://medicalguidelines.msf.org/es` | `compendium.json` |
| **15** | **Médecins Sans Frontières (MSF):** *Clinical Guidelines — Diagnosis and Treatment Manual (English)* | `Web` | EN | `health` | MSF Humanitarian Open Access | `https://medicalguidelines.msf.org/en` | `compendium.json` |
| **16** | **IFRC / Cruz Roja (Global First Aid Reference Centre):** *Directrices Internacionales de Primeros Auxilios y Reanimación (ES / EN)* | `Web` | ES / EN | `health` | Acceso Abierto Educativo IFRC / GFARC | `https://www.globalfirstaidcentre.org/resource/international-first-aid-resuscitation-and-education-guidelines-2020/` | `compendium.json` |
| **17** | **OMS / WHO (Español):** *Dengue y dengue grave — Fase crítica, signos de alarma y contraindicación de AINEs* | `Web` | ES | `health` | Acceso Abierto OMS | `https://www.who.int/es/news-room/fact-sheets/detail/dengue-and-severe-dengue` | `compendium.json` |
| **18** | **OMS / WHO (Español):** *Envenenamiento por mordeduras de serpiente — Primeros auxilios basados en evidencia y antivenenos* | `Web` | ES | `health` | Acceso Abierto OMS | `https://www.who.int/es/news-room/fact-sheets/detail/snakebite-envenoming` | `compendium.json` |
| **19** | **OMS / WHO (Español):** *Enfermedades diarreicas, Sales de Rehidratación Oral (SRO) y suplementación con Zinc* | `Web` | ES | `health` | Acceso Abierto OMS | `https://www.who.int/es/news-room/fact-sheets/detail/diarrhoeal-disease` | `compendium.json` |
| **20** | **OMS / WHO (Español):** *Enfermedad de Chagas (tripanosomiasis americana) — Transmisión vectorial y oral* | `Web` | ES | `health` | Acceso Abierto OMS | `https://www.who.int/es/news-room/fact-sheets/detail/chagas-disease-(american-trypanosomiasis)` | `compendium.json` |
| **21** | **MedlinePlus (NIH / Biblioteca Nacional de Medicina EE. UU.):** *Portal de Primeros Auxilios en Español* | `Web` | ES | `health` | Dominio Público (`17 U.S.C. § 105` — NIH/NLM) | `https://medlineplus.gov/spanish/firstaid.html` | `compendium.json` |
| **22** | **`ai-village-agents/help-kit`:** *PWA 100% Offline e Imprimible de Primeros Auxilios Agudos (hemorragias, calor, humo, RCP, anafilaxia)* | `GitHub` | EN | `health` | `CC0-1.0` (Dominio Público) | `https://github.com/ai-village-agents/help-kit` | `compendium.json` |
| **23** | **Kiwix WikiMed (`.zim`):** *Repositorio Oficial `wikipedia_es_medicine_maxi` y `wikipedia_en_medicine_maxi`* (Enciclopedia médica offline completa) | `Kiwix` | ES / EN | `health` | `CC-BY-SA 4.0` | `https://download.kiwix.org/zim/wikipedia/` | `compendium.json` |
| **24** | **Kiwix Zimit Salud y Emergencias (`.zim`):** *Repositorio Oficial con `medlineplus.gov_es_all` (`1,6 GB`), `ready.gov_es_all` (`1,9 GB`) y `solar.lowtechmagazine.com_mul_all` (`668 MB`)* | `Kiwix` | ES / EN | `health` | Dominio Público / `CC-BY-NC-SA` (según archivo `.zim`) | `https://download.kiwix.org/zim/zimit/` | `compendium.json` |

---

### C. Repositorios Open-Source de Hardware, Energía, Agroecología y Comunicaciones Off-Grid → Destino: `src/data/compendium.json`

*(Nota técnica sobre Kiwix `.zim`: se enlazan los índices permanentes de directorio en `download.kiwix.org` en lugar de un nombre fechado `_2026-10.zim` para evitar que `npm run check:links` falle cada semestre cuando Kiwix rota las compilaciones mensuales, documentando en `summaryEs`/`summaryEn` el prefijo exacto del paquete a descargar).*

| # | Nombre y Organización | Plataforma | Idioma | Pilar | Licencia | URL Exacta Verificada (`HTTP 200`) | Destino sugerido |
| :---: | :--- | :---: | :---: | :---: | :--- | :--- | :---: |
| **25** | **Meshtastic Firmware (`meshtastic/firmware`):** Código fuente oficial C++/PlatformIO para nodos malla LoRa `915 MHz` (`nRF52840` / `ESP32`) | `GitHub` | EN / ES | `comms` | `GPL-3.0` | `https://github.com/meshtastic/firmware` | `compendium.json` |
| **26** | **Organic Maps (`organicmaps/organicmaps`):** App open-source de mapas vectoriales 100% offline de Bolivia sin rastreadores (Android/iOS/Linux) | `GitHub` | ES / EN | `comms` | `Apache-2.0` | `https://github.com/organicmaps/organicmaps` | `compendium.json` |
| **27** | **CoMaps (`comaps/comaps`):** Fork comunitario abierto alojado en Codeberg de mapas vectoriales offline OpenStreetMap con gobernanza transparente | `Codeberg` | ES / EN | `comms` | `Apache-2.0` | `https://codeberg.org/comaps/comaps` | `compendium.json` |
| **28** | **OsmAnd (`osmandapp/OsmAnd`):** Navegación vectorial offline avanzada con curvas de nivel topográficas, trazas GPX y rutas rurales 4×4 | `GitHub` | ES / EN | `comms` | `GPL-3.0` | `https://github.com/osmandapp/OsmAnd` | `compendium.json` |
| **29** | **Kiwix Tools (`kiwix/kiwix-tools`):** Servidor ligero `kiwix-serve` y utilidades CLI para compartir archivos `.zim` por Wi-Fi local en casa/escuela/finca | `GitHub` | EN / ES | `comms` | `GPL-3.0` | `https://github.com/kiwix/kiwix-tools` | `compendium.json` |
| **30** | **CHIRP (`kk7ds/chirp`):** Herramienta multiplataforma estándar para programar memorias, frecuencias y tonos CTCSS/DCS en cientos de radios VHF/UHF/HF | `GitHub` | EN / ES | `comms` | `GPL-3.0` | `https://github.com/kk7ds/chirp` | `compendium.json` |
| **31** | **Reticulum Network Stack (`markqvist/Reticulum`):** Pila de red criptográfica resiliente para enlaces digitales sobre LoRa (`RNode`), radio paquete VHF/HF y Wi-Fi sin internet | `GitHub` | EN | `comms` | Reticulum License (código fuente abierto) | `https://github.com/markqvist/Reticulum` | `compendium.json` |
| **32** | **Briar (`briar/briar`):** Mensajería cifrada P2P sin servidores centrales capaz de sincronizar mensajes offline por **Bluetooth y Wi-Fi local** (o Tor con red) | `GitLab` | ES / EN | `comms` | `GPL-3.0` | `https://code.briarproject.org/briar/briar` | `compendium.json` |
| **33** | **F-Droid Client (`fdroid/fdroidclient`):** Tienda de aplicaciones libres Android con función de **compartir APKs offline por Wi-Fi local/Bluetooth** entre vecinos sin Google Play | `GitLab` | ES / EN | `comms` | `GPL-3.0` | `https://gitlab.com/fdroid/fdroidclient` | `compendium.json` |
| **34** | **Trail Sense (`kylecorry31/Trail-Sense`):** Caja de herramientas Android 100% offline: brújula, alerta de tormentas por barómetro, **inclinómetro solar** y balizas GPS | `GitHub` | ES / EN | `comms` | `MIT` | `https://github.com/kylecorry31/Trail-Sense` | `compendium.json` |
| **35** | **Gadgetbridge (`Freeyourgadget/Gadgetbridge`):** Monitoreo local de frecuencia cardíaca, sueño y sensores ambientales BLE en Android con **cero nube** | `Codeberg` | ES / EN | `health` | `AGPL-3.0` | `https://codeberg.org/Freeyourgadget/Gadgetbridge` | `compendium.json` |
| **36** | **diyBMS v4 (`stuartpittaway/diyBMSv4`):** Hardware y firmware abiertos para monitoreo/balanceo celda a celda de bancos estacionarios `LiFePO4` | `GitHub` | EN | `solar` | `CC-BY-NC-SA 2.0 UK` | `https://github.com/stuartpittaway/diyBMSv4` | `compendium.json` |
| **37** | **LibreSolar BMS C1 (`LibreSolar/bms-c1`) + Firmware MPPT:** Diseños KiCad y esquemáticos open-hardware (`CERN-OHL`) de BMS `LiFePO4` y controladores solares | `GitHub` | EN | `solar` | `CERN-OHL-S-2.0` / `Apache-2.0` | `https://github.com/LibreSolar/bms-c1` | `compendium.json` |
| **38** | **OpenEnergyMonitor / Emoncms (`emoncms/emoncms`):** Plataforma autoalojable (Raspberry Pi / local) para registrar generación solar FV, consumo eléctrico y temperaturas | `GitHub` | EN / ES | `solar` | `AGPL-3.0` | `https://github.com/emoncms/emoncms` | `compendium.json` |
| **39** | **farmOS (`farmOS/farmOS`) + Mycodo:** Sistema abierto de planificación y bitácora agroecológica para fincas (camas, semillas, lluvias, ganado e inventario) | `GitHub` | EN / ES | `food` | `GPL-2.0` | `https://github.com/farmOS/farmOS` | `compendium.json` |
| **40** | **Kiwix Appropedia (`other/`) & iFixit Español (`ifixit/`):** Archivos `.zim` completos de `appropedia_en_all_maxi` (`~3 GB`) e `ifixit_es_all` (reparación electrónica/herramientas offline) | `Kiwix` | ES / EN | `resilience` | `CC-BY-SA 4.0` / `CC-BY-NC-SA 3.0` | `https://download.kiwix.org/zim/ifixit/` | `compendium.json` |

---

## 5. Hoja de Ruta v2.1 Recomendada (De 6 a 7 Pilares + FlashDrive Maestro v2)

Para ejecutar esta expansión sin deuda técnica ni regresiones, se recomienda evolucionar formalmente `ROADMAP.md` a la **Versión v2.1 (Arquitectura de 7 Pilares)** a través de **4 bloques atómicos (GitHub Issues `#21` a `#24`)** en este orden estricto:

### Secuencia óptima de ejecución

1. **Bloque 1 — Issue `#21` `[Platform/QA]: Cierre de P0/P1 Auditoría #2 y Ampliación Taxonómica a 7 Pilares + Formatos Open-Source`** *(Prioridad Crítica — 1 sesión corta)*:
   - Corregir `[P0-FLASH-01]` en `scripts/build-flashdrive.mjs` (`sitio-web/offgrid-home-lab/` + `sitio-web/index.html` redirect) para que el servidor local del USB funcione al 100%.
   - Corregir `[P0-ROADMAP-02]` sincronizando `src/content/docs/en/roadmap.md`, `src/content/docs/roadmap.md` y `ROADMAP.md` a v2.1.
   - Eliminar el warning `elixir-heex` (`[P1-BUILD-03]`) cambiando ```` ```markdown ```` por ```` ```text ```` en `src/content/docs/lab/index.mdx` (L88).
   - Ocultar `#comp-count`, `#pdf-count` y `.calc-intro` en `@media print` (`[P1-PRINT-05]`) y añadir `lang` en `CourseProgress.astro` (`[P2-I18N-07]`).
   - Habilitar la categoría/pilar `health` (+ `food`, `shelter`, `comms` y filtro por formato `resourceType`) en `CompendiumCatalog.astro`, `PdfLibraryCatalog.astro`, `GlossaryDirectory.astro`, `check-compendium.mjs` y `build-flashdrive.mjs` (`[P1-TAXON-04]`).

2. **Bloque 2 — Issue `#22` `[Compendium/PDFs]: Integrar los 40 Recursos Open-Source Verificados HTTP 200 (33 en Compendio + 7 PDFs Nuevos en R2/FlashDrive)`** *(Prioridad Alta — 1 sesión)*:
   - Incorporar los **7 nuevos PDFs Core (`16,61 MB`)** en `src/data/pdf-library.json` y `public/library/ATTRIBUTION_AND_LICENSES.md` (elevando la biblioteca a **23 manuales verificados: `73,76 MB` Core / `201,23 MB` Completo**), actualizar `linkedPages` hacia los Cursos 02–07 (`[P1-SYNC-06]`) y extender `npm run check:links` para validar `pdf-library.json` (`[P2-VALID-08]`).
   - Incorporar los **33 recursos verificados** (Hesperian ES/EN, MSF ES/EN, IFRC, OMS Dengue/Ofidismo/Diarrea/Chagas, MedlinePlus, Kiwix `.zim` y los 16 repositorios GitHub/GitLab/Codeberg) en `src/data/compendium.json` (elevando el Compendio de 61 a **94+ recursos gratuitos verificados**, + las 3 nuevas guías DIY de Salud = **97 recursos**).

3. **Bloque 3 — Issue `#23` `[Course 08 / Pilar 7]: Salud Comunitaria, Primeros Auxilios y Prevención de Enfermedades en el Trópico Boliviano`** *(Prioridad Alta — 1 a 2 sesiones)*:
   - Publicar las **6 lecciones Nivel 0** en `src/content/docs/courses/health-offgrid/` (`index.mdx` + `01` a `06`) cumpliendo las **6 salvaguardas éticas y clínicas** de la Sección 3.6.
   - Construir `src/components/diagrams/HealthOffgridDiagrams.astro` (**4 diagramas SVG locales**: anatomía térmica del botiquín IP65, fisiología/preparación exacta SRO OMS `6:1/2`, línea de tiempo bifásica del dengue con ventana crítica día 3–7, y algoritmo visual de accidente ofídico *Qué hacer vs. Prohibido*) + el simulador seguro `src/components/HealthRehydrationTriagePlanner.astro`.
   - Publicar las **3 Guías DIY / Tarjetas Imprimibles** (`diy-botiquin-tropical-isotermico-ip65.mdx`, `diy-tarjetas-emergencia-sro-dengue-ofidismo.mdx`, `diy-camilla-improvisada-y-entablillado-campo.mdx`), sumar los **12 términos bilingües** en `glossary.json` (**108 términos totales**), registrar `LAB-018` y `LAB-019` en `lab/index.mdx`, agregar el Curso 08 en `astro.config.mjs` y crear las fichas resumen `/en/courses/` para paridad de navegación en inglés.

4. **Bloque 4 — Issue `#24` `[Release v2.1 / FlashDrive Maestro]: Sincronización R2 (#12), Ensamblaje del FlashDrive Maestro v2.1 (7 Pilares) y Simulacros Fase 6`** *(Cierre Maestro)*:
   - Ejecutar `npm run sync:r2 -- --upload` hacia el bucket `offgrid-home-lab-pdfs` con los **23 PDFs (`201,23 MB`)** y activar `PUBLIC_PDF_BASE_URL` en GitHub Actions (`Closes #12`).
   - Generar y probar en **Modo Avión real** el **FlashDrive Maestro v2.1** (`8 Cursos / 48 Lecciones + 22 Guías DIY + 15 Simuladores + 55 SVGs + 108 Términos ES/EN + ~97 Recursos + 23 PDFs con SHA-256`), verificando que `http://localhost:8080/` sobre `sitio-web/` y `ABRIR_OFFLINE.html` operen con cero errores antes de iniciar los simulacros físicos en domicilio y campo (`LAB-001`..`LAB-019`).
