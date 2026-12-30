# Auditoría Integral Carbon 001 — Calidad Técnica, UX/Impresión, Biblioteca PDF en Repositorio y Arquitectura Rural de 6 Pilares (Llano Boliviano)

- **Fecha:** 2026-12-30
- **Auditor / Arquitecto:** Carbon Quality Auditor & Master Roadmap Architect
- **Alcance:** Inspección completa basada en evidencia del repositorio `offgrid-home-lab` (Curso 01 completo, Investigaciones 01–03, 7 Guías DIY + Guía Archivo Offline, `compendium.json`, `glossary.json`, `haybox-recipes.json`, páginas `/en/`, CSS responsivo/impresión, componentes Astro y SVGs) + estudio de factibilidad legal/técnica de PDFs open-source en GitHub + planificación maestra de doble escala (**Escala A: Casa con Patio** y **Escala B: Propiedad en el Campo / Finca en el Llano**).

---

## 1. Tablero Ejecutivo de Calidad (Scoreboard Actual)

| Dimensión evaluada | Puntaje | Estado | Diagnóstico ejecutivo basado en evidencia |
| :--- | :---: | :---: | :--- |
| **Calidad técnica y pedagógica (ES)** | **9,3 / 10** | Sobresaliente | Física rigurosa Nivel 0, números honestos (biogás y solar), 50 recetas bolivianas adaptadas, precios locales Dic 2026. Solo `01-alternativas-glp-llano.md` quedó rezagado en formato borrador `.md`. |
| **Diseño Frontend y Responsividad** | **8,7 / 10** | Muy sólido | Modo Estudio (`Alt+S`), ancho amplio `64–84rem` y tablas convertidas a tarjetas en móvil (`<= 820px`) funcionan muy bien. Oportunidades claras en contraste WCAG oscuro, `a11y` de popups y brillo nocturno de SVGs. |
| **Impresión / Biblioteca PDF (`@media print`)** | **8,2 / 10** | Bueno con brecha P0 | Tablas sin corte de palabras (`8.6pt`) y auto-expansión de `<LessonGlossary />` excelentes, pero las calculadoras imprimen formularios crudos y los filtros activos ocultan fichas en Glosario/Compendio. |
| **Resiliencia Offline Real** | **8,8 / 10** | Muy alto | 0 dependencias externas, 14 diagramas/planos SVG locales y Pagefind estático. Sumar un paquete inicial de **12 PDFs open-source verificados (`57,15 MB`)** en `public/library/pdfs/` cerrará la brecha documental. |
| **Paridad Bilingüe (ES / EN)** | **5,4 / 10** | Brecha abierta | `compendium.json` y `glossary.json` tienen base bilingüe, pero existen **4 páginas en `/en/` vs. 22 en ES**, faltan `analogyEn`/`boliviaNoteEn` en glosario y Modo Estudio muestra textos en español dentro de `/en/`. |

---

## 2. Auditoría de Contenido, Exactitud Técnica y Consistencia Editorial

### 2.1 Fortalezas estructurales verificadas

1. **Estándar "Nivel 0" verdaderamente autocontenido:** Las 6 lecciones de `src/content/docs/courses/cooking-offgrid/` (`01` a `06`), las investigaciones `02` y `03`, y las 7 guías `diy-*.mdx` permiten estudiar y construir sin conexión ni videos externos, apoyándose en **14 diagramas/planos SVG locales** (`src/components/diagrams/*.astro`) y **52 términos** en `src/data/glossary.json`.
2. **Honestidad ingenieril adaptada al Trópico boliviano:**
   - `src/content/docs/research/03-viabilidad-biodigestor-llano.mdx` (L25–71) y `05-biogas-domestico-llano.mdx` (L31–55) desmontan con cálculo estequiométrico realista el mito urbano del biogás solo con sobras de cocina (`1,5 kg/día` → `100–135 L/día` → `18–25 min` de llama a `320 L/h`), a la vez que cuantifican la ventaja mesofílica de Santa Cruz, Beni y Pando (`25–35 °C`, `TRH 20–30 días` = reactor `2,5–3×` menor que en el Altiplano).
   - `src/content/docs/courses/cooking-offgrid/03-cocinas-hornos-solares-llano.mdx` (L37–51) y `SolarCookerPlanner.astro` (L152–177) modelan correctamente el cruce cenital del sol en latitudes tropicales del hemisferio sur (`11,0° S` Cobija a `17,8° S` Santa Cruz: sol al Norte en época seca May–Sep y cenital/leve Sur en Nov–Ene).
3. **Pertinencia cultural y seguridad microbiológica:** `src/data/haybox-recipes.json` (L1–552) adapta **50 preparaciones reales de Bolivia** (*majadito*, *locro carretero*, *poroto cumanda*, *keperí*, *pescado pacú/surubí*, *tojorí*, *mocochinchi*) exigiendo hervor previo de `15–20 min` para inactivar la **fitohemaglutinina** en porotos/frijoles (`02-olla-bruja-retencion-termica.mdx` L123–127) y control de la zona de peligro (`5–60 °C`, apertura obligatoria `> 65 °C`).

### 2.2 Hallazgos concretos de contenido y consistencia (P0 / P1 / P2)

#### `[P0-CONT-01]` `src/content/docs/research/01-alternativas-glp-llano.md` quedó en formato `.md` antiguo y desactualizado
- **Evidencia exacta:**
  - **L1–7:** Es archivo `.md` (no `.mdx`), por lo que carece de `<PrintButton />` al inicio, no tiene ningún popup `<Term id="..." />` en el texto y no incluye `<LessonGlossary />` al cierre, incumpliendo `AGENTS.md` §2 (L17–21).
  - **L8:** Mantiene la etiqueta `Estado: Borrador v1 (Fase 1)`.
  - **L18–24:** Su tabla comparativa tiene **7 columnas**, rompiendo la regla de compacidad (`<= 6` columnas) para lectura limpia e impresión A4.
  - **L20–24 (Desfase de precios frente a documentos posteriores):** Reporta Cocina Solar DIY en `100–450 Bs` (frente a `10–30 Bs` CooKit y `100–250 Bs` Horno Doble Caja en `03-cocinas-hornos-solares-llano.mdx` L28–29), Cohete/TLUD en `80–350 Bs` (frente a `20–120 Bs` TLUD y `40–150 Bs` Cohete 16 ladrillos en `02-estufa-cohete-vs-tlud.mdx` L46–67) y eléctrica en `350–1.000 Bs` (frente a `300–650 Bs` inducción y `450–850 Bs` EPC en `06-coccion-electrica-y-plan-anual.mdx` L47–51).
  - **L48–52:** Lista como "Preguntas abiertas" con casillas vacías `[ ]` tres investigaciones que **ya fueron completadas y publicadas** en `Investigación 02` (`#3`) e `Investigación 03` (`#4`), sin enlazarlas.
- **Acción recomendada:** Migrar a `01-alternativas-glp-llano.mdx`, armonizar rangos de precios Dic 2026, compactar la tabla a 6 columnas, integrar `<PrintButton />`, `<Term />` y `<LessonGlossary />`, y enlazar las Investigaciones 02 y 03 como resueltas.

#### `[P1-CONT-02]` Enlaces y referencias pre-cierre en `Lección 01`, `Bitácora Lab` y `Guía Archivo Offline`
- **`src/content/docs/courses/cooking-offgrid/01-estrategia-hibrida-llano.mdx`:**
  - **L73:** Dice `(en la Investigación 01 y el issue #4 analizamos exactamente cuántos kilos diarios se necesitan)` en lugar de enlazar directamente a `Investigación 03` (`/offgrid-home-lab/research/03-viabilidad-biodigestor-llano/`).
  - **L105:** En la tabla de guías DIY, la fila de **Biodigestor Tubular** muestra texto plano `En **Lección 05** (Issue #4)` sin hipervínculo hacia `Lección 05` ni hacia la 7.ª guía DIY `diy-biodigestor-tambor-200l.mdx`.
- **`src/content/docs/lab/index.md`:**
  - **L13–19:** La tabla de experimentos planificados lista únicamente `LAB-001` a `LAB-004`, omitiendo **`LAB-005`** (auditoría de 7 días pesando residuos orgánicos asignada en `05-biogas-domestico-llano.mdx` L18 y L107–119) y **`LAB-006`** (ensayo de 48 h sin garrafa asignado en `06-coccion-electrica-y-plan-anual.mdx` L132–144). Además, convertir `lab/index.md` a `.mdx` con `<PrintButton />` y una **ficha de registro en blanco imprimible** facilitará anotar temperaturas con lápiz en el patio sin electricidad.
- **`src/content/docs/compendium/guia-archivo-offline.mdx`:**
  - **L40:** Indica imprimir `Las **6 Guías DIY con planos SVG**`, omitiendo la **7.ª Guía DIY** (`diy-biodigestor-tambor-200l.mdx`).
  - **L1–180:** Aunque incluye `<LessonGlossary ids={['respaldo-3-2-1', 'kiwix-zim', 'off-grid']} />` al final (L180), **no usa ningún `<Term />` en el cuerpo del documento**.
  - **L103:** Omite advertir que `FAO_Una_Huerta_Para_Todos_i3846s.pdf` pesa **`32,39 MB`** (dato clave si se descarga con datos móviles).

#### `[P1-CONT-03]` Brechas de paridad bilingüe (`/en/`) y discrepancia en `CourseProgress`
- **Cobertura actual:** Existen solo **4 archivos** bajo `src/content/docs/en/` (`en/index.mdx`, `en/compendium/index.mdx`, `en/glossary/index.mdx`, `en/courses/cooking-offgrid/index.mdx`) frente a **22 páginas en español**. Al navegar en inglés por el menú lateral (`astro.config.mjs` L181–224), Starlight muestra avisos de contenido faltante en `Roadmap`, `Workflow`, `Research` y `Home Lab Log`.
- **Discrepancia verificada en `src/content/docs/en/courses/cooking-offgrid/index.mdx` (L1–18):** El `Handoff 011` (L30) afirma que `CourseProgress` quedó habilitado 6/6 en la versión EN, pero el archivo real `en/courses/cooking-offgrid/index.mdx` contiene solo una lista estática numerada bajo el título `"Planned Syllabus"` sin montar `<CourseProgress />`.
- **Glosario EN recortado (`src/data/glossary.json` + `GlossaryDirectory.astro` L70–79 + `Term.astro` L38–49):** El esquema JSON actual tiene `simpleEn`, pero carece de `analogyEn` y `boliviaNoteEn`. Por ello, tanto `/en/glossary/` como `<Term lang="en" />` ocultan la analogía cotidiana y la nota del Llano boliviano.

#### `[P2-CONT-04]` Validador `scripts/check-compendium.mjs` y matices técnicos finos de seguridad
- **Puntos ciegos del validador (`scripts/check-compendium.mjs` L57–65):**
  1. No verifica en disco que las rutas internas (`isInternal: true`, ej. `/offgrid-home-lab/compendium/...` o futuros `/offgrid-home-lab/library/pdfs/...`) existan realmente en `src/content/docs/` o `public/`.
  2. En `src/data/compendium.json` (L565, L590, L808), tres entradas marcan `"downloadablePdf": true` aunque su `url` apunta a páginas catálogo HTML (`aprovecho.org/publications/`, `mecs.org.uk/publications/`, handle DSpace de IKIAM) en vez del bitstream `.pdf` directo.
  3. Las 3 URLs antiguas `https://www.fao.org/3/...` sufren hoy una cadena de **3 redirecciones HTTP 301** hacia `openknowledge.fao.org/server/api/core/bitstreams/<uuid>/content` (donde `HEAD` devuelve `application/json` y solo `GET` entrega `application/pdf`).
- **Tres matices técnicos recomendados para pulir seguridad en Fase 1:**
  1. **Ubicación del quemador de biogás vs. reactor (`CookingTechDiagrams.astro` L247 y `05-biogas-domestico-llano.mdx` L82):** Precisar que el **biodigestor, trampa de agua, filtro H₂S y gasómetro van 100% en exterior abierto**, mientras que la hornalla de biogás filtrado (a diferencia de una estufa de leña Cohete/TLUD) sí puede usarse bajo galería o cocina bien ventilada.
  2. **Contacto de bolsa de hornear en CooKit (`diy-cocina-solar-cookit.mdx` L55):** Añadir recomendación de evitar que la bolsa toque directamente una tapa negra seca a `> 125 °C` (usando aro de alambre/ramitas o bol Pyrex invertido).
  3. **Despresurización natural en Olla de Presión Eléctrica (`06-coccion-electrica-y-plan-anual.mdx` L61–69):** Recomendar **despresurización natural (`10–15 min` desenchufada)** en granos y caldos: aprovecha el calor retenido gratis, evita quemaduras por chorro de vapor y previene obstrucción de la válvula por espuma de legumbres/quinua.

---

## 3. Auditoría de Frontend, UX, Accesibilidad e Impresión PDF

| Prioridad | Componente / Archivo (Líneas) | Problema detectado | Solución técnica recomendada |
| :---: | :--- | :--- | :--- |
| **P0** | `src/styles/print.css` (L29–43) + `GlossaryDirectory.astro` (L111) + `CompendiumCatalog.astro` (L149) | **Filtros activos borran contenido al imprimir y calculadoras imprimen `<input>/<select>` crudos:** Si el usuario filtra el Glosario o el Compendio y pulsa Imprimir, `style="display: none"` oculta el resto de la biblioteca en el PDF (solo `HayboxRecipeBook` fue protegido en `print.css` L95). Además, las 6 calculadoras imprimen botones `.preset-bar` y controles de formulario vacíos de contexto en papel. | En `print.css`: forzar `.glossary-entry-card { display: block !important; }`, `.comp-card { display: flex !important; }`, ocultar `.preset-bar, .calc-grid, .calc-methods, .calc-fieldset` en papel (o mostrar una línea resumen de parámetros) conservando `.calc-result` y `.calc-advice`. |
| **P0** | `astro.config.mjs` (L19–40, L63–126) | **Modo Estudio sin i18n en `/en/` y botón TOC inactivo entre `800px` y `1151px`:** `mountStudyToolbar()` inyecta etiquetas fijas en español (`Ocultar menú`, `Modo Estudio`) incluso en páginas `/en/`. Además, entre `50rem` (`800px`) y `72rem` (`1152px`), `data-has-toc` es `true` pero Starlight ya oculta `aside.right-sidebar-container`, dejando un botón `◨ Ocultar índice` sin efecto visual. | Detectar `document.documentElement.lang === 'en'` en `clientEnhancementsScript` para textos ES/EN, y ocultar `#study-toggle-right` mediante `@media (max-width: 71.99rem)` en `custom.css`. |
| **P1** | `HayboxPlanner.astro` (L241–252), `SolarCookerPlanner.astro` (L230–262), `AnnualCookingPlanner.astro` (L275–281) | ** Contraste WCAG AA insuficiente en modo oscuro:** Los colores semáforo inyectados inline por JS (`#15803d` verde, `#b45309` ámbar, `#dc2626` rojo) sobre fondo oscuro `#17181c` dan ratios de **`3,6:1` a `3,9:1`** (fallan el mínimo WCAG AA de `4,5:1`). | Reemplazar `el.style.color` inline por clases CSS `.status-ok`, `.status-warn`, `.status-danger` con variables adaptadas a `[data-theme='dark']` (`#4ade80`, `#fbbf24`, `#f87171`) y `[data-theme='light']` / `@media print` (`#15803d`, `#b45309`, `#dc2626`). |
| **P1** | `src/components/diagrams/*.astro` (los 7 archivos, 14 SVGs) | **Deslumbramiento nocturno en modo oscuro:** Todos los SVGs usan lienzo fijo `<rect fill="#f8fafc" />`. Aunque garantiza buen contraste interno e impresión perfecta, genera bloques blancos muy brillantes de noche (y mayor consumo OLED en apagones). | Atenuar suavemente el lienzo en modo oscuro (`[data-theme='dark'] .svg-diagram-card svg { filter: brightness(0.92) contrast(0.98); }` o variables CSS `--og-svg-bg` con override `#ffffff` en `@media print`). |
| **P1** | `src/components/Term.astro` (L20–55) y las 6 calculadoras | **Accesibilidad (`a11y`) de teclado y lectores de pantalla:** `<Term />` declara `aria-haspopup="dialog"` sin `aria-controls` ni gestión de foco al abrir/cerrar con `Escape`; los bloques `.calc-result` carecen de `aria-live="polite"`. | Vincular `id` único con `aria-controls`, mover/restaurar foco en `Term.astro` y añadir `aria-live="polite"` a los contenedores `.calc-result`. |
| **P2** | `Term.astro` (L28) y `LessonGlossary.astro` (L15) | **Ruido en el índice offline Pagefind:** Pagefind indexa decenas de veces las definiciones ocultas dentro de `.term-popup` y `<details class="lesson-glossary">` en cada lección, diluyendo los resultados de búsqueda frente a `/glossary/`. | Agregar `data-pagefind-ignore` en `<span class="term-popup">` y en `<details class="lesson-glossary">` (dejando `/glossary/` como fuente canónica indexada). |
| **P2** | `src/styles/custom.css` (L75 vs L123 vs L174) | **Brecha de `20px` en breakpoints (`800px` vs `820px`):** Starlight activa layout escritorio a `50rem` (`800px`), pero las tablas pasan de tarjetas móviles a tabla escritorio recién a `821px`. | Unificar el breakpoint de tablas responsivas a `50rem` (`800px`) o `52rem` (`832px`). |

---

## 4. Estudio de Factibilidad y Arquitectura: Almacenar PDFs Open-Source (ES/EN) en el Repositorio

### 4.1 Restricciones técnicas reales de GitHub + GitHub Pages

1. **Estado actual medido del repositorio:** `.git` pesa apenas **`2,4 MB`**, `src/` **`700 KB`** y el sitio compilado `dist/` **`6,9 MB`**. Tenemos un margen amplio y limpio.
2. **Límites duros y blandos de GitHub / GitHub Pages:**
   - **Tamaño máximo por archivo en Git:** `100 MB` bloqueo estricto en `git push` (advertencia desde `50 MB`).
   - **Tamaño recomendado del repositorio Git:** mantener **`< 500 MB`** (ideal `< 150–200 MB` para que `git clone` siga siendo rápido en conexiones lentas o móviles en Bolivia; límite recomendado de salud en GitHub `< 1 GB`).
   - **Límite del artefacto de GitHub Pages (`actions/upload-pages-artifact@v3`):** **`1 GB`** descomprimido para `dist/`, ancho de banda blando de `100 GB/mes` y timeout de despliegue de `10 minutos`.
   - **Por qué NO usar Git LFS:** GitHub Free incluye solo `1 GB` de almacenamiento LFS y **`1 GB/mes` de transferencia LFS**; unas pocas descargas o ejecuciones de CI agotan la cuota mensual y rompen el despliegue.
   - **Inflación del historial binario:** Git no comprime deltas de PDFs re-editados. **Regla:** solo versionar en `public/library/pdfs/` ediciones finales e inmutables (cero re-subidas frecuentes del mismo binario).

### 4.2 Arquitectura Híbrida de 3 Niveles Recomendada

| Nivel | Ubicación técnica | Regla de tamaño | Cómo llega al usuario offline | Casos de uso exactos |
| :--- | :--- | :--- | :--- | :--- |
| **Nivel 1 — Pack Nuclear en Repo** | `public/library/pdfs/<slug>.pdf` | **`<= 9 MB` c/u** · Tope total **`<= 80–120 MB`** | Automático con `git clone`, `Download ZIP`, copia de `dist/` a USB y clic directo en GitHub Pages (`✅ Disponible Offline`). | Manuales esenciales de alta densidad técnica (Aprovecho, FAO Biogás, FAO Agua Lluvia, GIZ Solar, NREL PV+Baterías, INTI Baño Seco, USDA Canning, CONAVI Bioclimática, CISA Radio). |
| **Nivel 2 — Manuales Pesados** | **GitHub Releases** (`tag: library-v1.0`) | **`10 MB – 2 GB` c/u** (0 impacto en `.git` ni en Pages) | Descarga directa HTTPS con SHA-256 desde Releases sin inflar `git clone`. | Libros ilustrados de `28–38 MB`: RedBioLAC/IKIAM (`28,29 MB`), UN-Habitat Tropical Design (`30,46 MB`), FAO Huerta (`32,39 MB`), Eawag SODIS (`36,33 MB`). |
| **Nivel 3 — Enciclopedias Mega** | Fuentes oficiales / Kiwix / Apps | **`> 500 MB`** (`1–15 GB`) | Wi-Fi directo a tarjeta microSD / pendrive OTG (`64–128 GB`) según `guia-archivo-offline.mdx`. | Archivos `.zim` (Appropedia, WikiMed ES, Wikipedia ES, iFixit) y mapas vectoriales offline de Bolivia (Organic Maps / OsmAnd). |

### 4.3 Auditoría Legal y Matriz de Licencias para Repositorio Público

> **Regla jurídica crítica para `offgrid-home-lab`:** Al ser un repositorio público en GitHub, **nunca** se debe aplicar una licencia única permisiva (como MIT) sobre terceros documentos con cláusula `NC` (*No Comercial*) o `ND` (*Sin Derivadas*). La carpeta `public/library/pdfs/` debe incluir un archivo **`ATTRIBUTION_AND_LICENSES.md`** explícito separando el código/guías propias del proyecto respecto de los manuales de terceros redistribuidos íntegramente sin modificaciones.

| Licencia / Régimen | ¿Permitido alojar PDF en repo público? | Requisitos legales exactos para `ATTRIBUTION_AND_LICENSES.md` |
| :--- | :---: | :--- |
| **Dominio Público Federal EE. UU. (`17 U.S.C. § 105`)** *(USDA, NREL/DOE, CISA, EPA, CDC, FEMA)* | **SÍ (100% libre)** | Citar agencia autora, título, código de publicación y año; aclarar que la inclusión no implica respaldo oficial de la agencia. |
| **`CC0 1.0` / Dominio Público / Datos Abiertos Gob.** | **SÍ (100% libre)** | Citar fuente institucional original, fecha y enlace de procedencia. |
| **`CC-BY 3.0 / 4.0`** | **SÍ** | Nombre del autor/institución, título, enlace a la licencia CC-BY e indicar que el PDF se redistribuye sin modificaciones. |
| **`CC-BY-SA 3.0 / 4.0`** *(ej. Energypedia / GIZ SFD)* | **SÍ** | Igual que `CC-BY`; el PDF íntegro conserva su licencia `CC-BY-SA` (no impone `SA` al código Astro del sitio mientras se distribuya como obra separada en biblioteca). |
| **`CC-BY-NC-SA 3.0 IGO` (FAO)** y **`CC-BY-NC-ND 3.0` (IKIAM/RedBioLAC)** | **SÍ (redistribución gratuita sin fines comerciales)** | 1) Redistribuir el PDF **íntegro sin alteraciones**; 2) Cita oficial exacta + URL de licencia; 3) Descargo de no-respaldo (*"La FAO no respalda..."*); 4) Advertir en `LICENSE` raíz que estos PDFs tienen restricción **No Comercial (`NC`)** para quien bifurque (*fork*) el repositorio. |
| **Copyright estándar / "Todos los derechos reservados"** *(normas ISO/IEEE/NB pagas, libros comerciales, manuales sin licencia explícita)* | **PROHIBIDO espejo local** | **Nunca** subir al repo ni a Releases. Solo enlazar con `availability: "online-external"` si la entidad los publica gratis en su web oficial. |

### 4.4 Pack Inicial Curado de 12 PDFs Open-Source Verificados en Vivo (`HTTP 200` · `57,15 MB` Totales)

Todos los enlaces siguientes fueron probados en vivo el `2026-12-30` verificando respuesta `HTTP 200/206`, cabecera binaria real `%PDF-1.x` (`Content-Type: application/pdf`) y tamaño exacto en megabytes:

#### A. Nivel 1 — Pack Nuclear para `public/library/pdfs/` (12 PDFs = `57,15 MB` totales: 6 ES + 6 EN)

| # | Dominio / Pilar | Nombre de archivo propuesto (`public/library/pdfs/`) | Institución, Idioma y Tamaño Real | Licencia verificada | Integración en Lecciones / Compendio |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | Cocción Biomasa | `aprovecho-principios-diseno-estufas-lena-es.pdf` | Aprovecho / PCIA / EPA · **ES** · **`1,07 MB`** (`HTTP 200`) | Open Educational Grant (EPA/PCIA) | `Curso 01 L04`, `Investigación 02`, `diy-estufa-cohete-ladrillo.mdx` |
| **2** | Cocción Biomasa | `aprovecho-design-principles-wood-stoves-en.pdf` | Aprovecho / EPA `402-K-05-004` · **EN** · **`1,02 MB`** (`HTTP 200`) | US EPA / PCIA Open Access | `en/courses/cooking-offgrid/`, `aprovecho-publications` |
| **3** | Cocción Limpia | `aprovecho-clean-burning-cookstoves-2021-pt1-en.pdf` | Aprovecho Research Center (2.ª Ed.) · **EN** · **`7,05 MB`** (`HTTP 200`) | Open Access (Aprovecho) | `Curso 01 L04` (Cohete + TLUD + pruebas de emisiones) |
| **4** | Biogás y Biol | `fao-manual-biogas-as400s-es.pdf` | FAO / MINENERGÍA / PNUD · **ES** · **`2,85 MB`** (`HTTP 200`) | `CC-BY-NC-SA 3.0 IGO` | `Curso 01 L05`, `Investigación 03`, `diy-biodigestor-tambor-200l.mdx` |
| **5** | Energía Solar FV | `giz-guia-instalacion-sfd-es.pdf` | GIZ / EnDev / Energypedia · **ES** · **`6,15 MB`** (`HTTP 200`) | `CC-BY-SA 3.0 Unported` | `Fase 3 — Curso 02 (Solar FV Off-Grid)`, `energypedia-shs-planning` |
| **6** | Solar + Baterías | `nrel-pv-storage-om-best-practices-73822-en.pdf` | NREL / Sandia (`NREL/TP-7A40-73822`) · **EN** · **`4,56 MB`** (`HTTP 200`) | Public Domain (`17 U.S.C. § 105`) | `Fase 3 — Curso 02 (Mantenimiento FV, BESS LiFePO4 y SPD)` |
| **7** | Agua de Lluvia | `fao-captacion-agua-lluvia-i3247s-es.pdf` | FAO América Latina · **ES** · **`4,66 MB`** (`HTTP 200`) | `CC-BY-NC-SA 3.0 IGO` | `Pilar 1 Agua (Techos, first-flush, filtros y cisternas)` |
| **8** | Saneamiento Seco | `inti-susana-saneamiento-seco-orina-es.pdf` | INTI Argentina / SuSanA `#2583` · **ES** · **`8,25 MB`** (`HTTP 200`) | Open Access Institucional (INTI/SuSanA) | `Pilar 5 Saneamiento (Baño seco UDDT doble cámara en campo)` |
| **9** | Conservación | `usda-home-canning-guide01-principles-en.pdf` | USDA / NCHFP (`AIB-539` Guide 1) · **EN** · **`3,62 MB`** (`HTTP 200`) | Public Domain (`17 U.S.C. § 105`) | `Pilar 3 Alimentos (Envasado seguro, acidez pH 4,6 y botulismo)` |
| **10** | Vivienda Tropical | `conavi-vivienda-bioclimatica-calido-es.pdf` | SEDATU / CONAVI · **ES** · **`8,23 MB`** (`HTTP 200`) | Datos Abiertos / Libre Uso Público | `Pilar 4 Vivienda y Clima Pasivo (Cálido húmedo/subhúmedo)` |
| **11** | Radio Emergencia | `cisa-auxfog-auxiliary-comms-en.pdf` | US DHS / CISA (`AUXFOG v1.1`) · **EN** · **`3,27 MB`** (`HTTP 200`) | Public Domain (`17 U.S.C. § 105`) | `Pilar 6 Comunicaciones (HF/VHF/UHF, antenas y operación)` |
| **12** | Radio Frecuencias | `cisa-nifog-2-02-radio-interop-en.pdf` | US DHS / CISA (`NIFOG v2.02`, Dic 2024) · **EN** · **`6,42 MB`** (`HTTP 200`) | Public Domain (`17 U.S.C. § 105`) | `Pilar 6 Comunicaciones (Canales, protocolos y planificación)` |

*(URLs fuente exactas verificadas para descarga automatizada en script `scripts/fetch-library-pdfs.mjs`:*
1. `https://aprovecho.org/?paybox_id=140`
2. `https://aprovecho.org/?paybox_id=77`
3. `https://aprovecho.org/?paybox_id=146`
4. `https://openknowledge.fao.org/server/api/core/bitstreams/3763f13e-2295-42c6-902a-37477a406719/content`
5. `https://energypedia.info/images/0/0b/Gu%C3%ADa_de_instalaci%C3%B3n_de_SFD_-_2013.pdf`
6. `https://docs.nlr.gov/docs/fy19osti/73822.pdf`
7. `https://openknowledge.fao.org/server/api/core/bitstreams/74ed2270-a914-48e1-a744-c27788fe9f36/content`
8. `https://www.susana.org/_resources/documents/default/3-2583-7-1466149548.pdf`
9. `https://nchfp.uga.edu/papers/guide/GUIDE01_HomeCan_rev0715.pdf`
10. `https://www.gob.mx/cms/uploads/attachment/file/496218/CriteriosTecnicosParaUnaViviendaAdecuada.pdf`
11. `https://www.cisa.gov/sites/default/files/publications/AUXFOG%2520June%25202016%2520-%2520508%2520Reviewed%2520-%2520Final%2520%25282-16-17%2529.pdf`
12. `https://www.cisa.gov/sites/default/files/2024-12/NIFOG%202.02_508%20FINAL%20VERSION%2012%2003%202024.pdf`)*

#### B. Nivel 2 — Pack Pesado Verificado para GitHub Releases `library-v1.0` (`127,47 MB` fuera de `.git`)

| # | Manual completo verificado (`HTTP 200`, `%PDF`) | Idioma | Tamaño Real | Licencia | Por qué va a Releases y no a `public/` |
| :---: | :--- | :---: | :---: | :--- | :--- |
| **R1** | **RedBioLAC / IKIAM:** *Biodigestores Tubulares — Guía de Diseño y Manual de Instalación* (`L-IKIAM-000005.pdf`) | ES | **`28,29 MB`** | `CC-BY-NC-ND 3.0` | Evita inflar `git clone` en +28 MB; descarga directa desde Release oficial. |
| **R2** | **UN-Habitat:** *Sustainable Building Design for Tropical Climates* (`> 400 págs.`) | EN | **`30,46 MB`** | UN-Habitat Open Access | Tratado completo de física bioclimática tropical ideal como activo de Release. |
| **R3** | **FAO:** *Una Huerta para Todos — Manual de Auto-Instrucción* (`i3846s.pdf`) | ES | **`32,39 MB`** | `CC-BY-NC-SA 3.0 IGO` | Descubierto en auditoría con `32,4 MB`; mejor en Release que dentro de `.git`. |
| **R4** | **Eawag / Sandec:** *SODIS Manual — Guidance on Solar Water Disinfection* | EN | **`36,33 MB`** | Eawag / SuSanA Open Access | Manual maestro ilustrado de desinfección solar UV-A; ideal en Release. |

*(URLs directas verificadas en vivo para R1–R4:*
- R1: `https://repositorio.ikiam.edu.ec/jspui/bitstream/RD_IKIAM/351/1/L-IKIAM-000005.pdf` (`28,29 MB`, `%PDF-1.3`)
- R2: `https://unhabitat.org/sites/default/files/download-manager-files/Sustainable%20Building%20Design%20for%20Tropical%20Climates_1.pdf` (`30,46 MB`, `%PDF-1.5`)
- R3: `https://openknowledge.fao.org/server/api/core/bitstreams/a7b544d0-a107-4616-a05e-f88a2de6a7ce/content` (`32,39 MB`, `%PDF-1.3`)
- R4: `https://www.sodis.ch/methode/anwendung/ausbildungsmaterial/dokumente_material/sodismanual_2016.pdf` (`36,33 MB`, `%PDF-1.4`))*

### 4.5 Opción Aprobada (Decisión del Usuario): Repo Git Ultraliviano + Índice Maestro S3 / Cloudflare R2 + Generador de FlashDrive Autocontenido

Tras evaluar la factibilidad de las secciones 4.1–4.4, el usuario aprobó una arquitectura superior a versionar binarios en Git: **0 PDFs binarios en Git** (`repo < 10 MB` de forma permanente) combinados con un **Índice Maestro Agnóstico (`src/data/pdf-library.json`)** servido desde **Cloudflare R2 Free Tier** (con *fallback* automático a espejos oficiales verificados o GitHub Releases) y un **Generador de FlashDrive USB 100% autocontenido en 1 comando**.

#### Por qué Cloudflare R2 + FlashDrive CLI supera a guardar 57–185 MB dentro de Git

- **Cloudflare R2 Free Tier:** ofrece **`10 GB/mes`** de almacenamiento gratuito (más de `50×` el tamaño de nuestros 16 PDFs = `184,62 MB`), **`$0` de costos de egreso ilimitado** (sin riesgo de factura sorpresa por descargas masivas), **`10 millones` de lecturas/mes** gratuitas y **API 100% compatible con S3** (funciona con `rclone` y `aws s3 sync` sin *vendor lock-in*).
- **Agnosticismo total y *fallback* garantizado:** el sitio estático Astro lee `import.meta.env.PUBLIC_PDF_BASE_URL` en compilación; si el usuario configura su dominio personalizado R2 (`https://cdn-pdfs.tu-dominio.org` o `https://pub-xxx.r2.dev`), todos los enlaces sirven desde R2 a velocidad de CDN global, y si la variable no está configurada (o en forks de la comunidad), cada tarjeta cae limpiamente al `mirrorUrl` oficial verificado HTTP 200.
- **Git siempre ágil en conexiones lentas de Bolivia:** `git clone` permanece por debajo de `10 MB`, evitando inflar `.git` con binarios no comprimibles y eliminando por completo las cuotas de Git LFS o límites de artefacto de GitHub Pages.

#### Comparativa de arquitecturas de distribución PDF

| Criterio | Binarios en Repo Git (`public/library/pdfs/`) | Solo GitHub Releases | **Opción Aprobada: Git `< 10 MB` + Cloudflare R2 + FlashDrive CLI** |
| :--- | :--- | :--- | :--- |
| **Peso de `.git` / `git clone`** | `60–190 MB` (crece con cada actualización) | `< 10 MB` | **`< 10 MB` permanente (0 binarios en Git)** |
| **Almacenamiento gratuito** | Tope sano `< 150–500 MB` | `2 GB` por archivo | **`10 GB/mes` en R2 Free Tier (`54×` la biblioteca actual)** |
| **Costo de transferencia (egreso)** | Blando `100 GB/mes` en Pages | Sin cuota explícita, menos flexible | **`$0` egreso ilimitado + `10M` lecturas/mes + fallback oficial** |
| **Acoplamiento de proveedor** | Atado a GitHub | Atado a GitHub Releases | **Agnóstico S3** (`rclone`/`aws s3`, portable a R2, MinIO, S3 o servidor local) |
| **Separación legal (`NC`/`ND`)** | Binarios `NC`/`ND` dentro del árbol Git | Separado en artefactos Release | **Separación limpia:** solo metadatos + `ATTRIBUTION_AND_LICENSES.md` en Git |
| **Experiencia offline en USB** | Requiere copiar carpetas manualmente | Descarga manual uno por uno | **1 comando CLI** genera pendrive listo con `dist/`, PDFs, SHA-256 e índice HTML |

#### Flujo operativo de los 3 artefactos maestros

1. **`src/data/pdf-library.json` (Fuente única de verdad):** inventario validado de los **16 PDFs verificados (`57,15 MB` Core + `127,47 MB` Pesado = `184,62 MB`)** con `r2Key`, `mirrorUrl`, licencia, atribución, pilar, tamaño exacto y páginas del sitio vinculadas. Alimenta automáticamente el catálogo web (`/compendium/biblioteca-pdf/`) y ambos scripts CLI.
2. **`scripts/sync-pdfs-r2.mjs` (Sincronizador de espejo S3 / R2):** descarga los 16 PDFs en `.cache/pdf-library/pdfs/` (ignorado por Git), verifica cabecera binaria `%PDF-` + hash `SHA-256`, genera `manifest-with-sha256.json` y permite subir directo con `--upload` (vía `rclone` o `aws s3 sync` usando `R2_ENDPOINT` y `R2_BUCKET`) o imprime el comando exacto listo para ejecutar.
3. **`scripts/build-flashdrive.mjs` (Generador de FlashDrive de Emergencia):** en un solo comando (`node scripts/build-flashdrive.mjs --out /media/tu-pendrive --pack core|all`) compila/copia el sitio estático (`sitio-web/`), descarga y verifica cada PDF por pilar (`library/pdfs/<pillar>/`), calcula `library/SHA256SUMS.txt`, copia `ATTRIBUTION_AND_LICENSES.md` y genera **`ABRIR_OFFLINE.html`** (índice local sin internet ni servidor) + **`README_EMERGENCIA.txt`**.

---

## 5. Ingeniería de los 6 Pilares para Propiedad en el Campo (Llano / Trópico Boliviano)

Expandir el proyecto desde **Escala A (Casa Urbana/Periurbana con Patio)** hacia **Escala B (Propiedad en el Campo / Quinta o Finca Autosuficiente en Santa Cruz, Beni o Pando)** exige adaptar cada pilar a cuatro realidades físicas del Trópico boliviano:
- **Pluviometría bimodal extrema:** `1.100–2.200+ mm/año` concentrados en tormentas intensas de noviembre a marzo (riesgo de barro, inundación y nivel freático alto, especialmente en Beni y llanura cruceña) seguidos por **4–5 meses secos (mayo–septiembre)** y humo de chaqueo en agosto–octubre.
- **Calor húmedo constante + *Surazos*:** `28–38 °C` y `70–85%` de humedad relativa casi todo el año (acelera biodigestión, pero multiplica gorgojos, hongos, bacterias alimentarias y estrés térmico en baterías), interrumpido en invierno por frentes polares (*surazos*) que desploman la temperatura a `10–14 °C` con viento Sur y llovizna.
- **Tormentas eléctricas severas y fauna/vectores tropicales:** alta densidad de descargas atmosféricas, mosquitos vectores (*Aedes*, malaria en zonas amazónicas), termitas (*turiro*) y roedores.

### Análisis Técnico por Pilar y Sinergias en el Campo

#### Pilar 1 — Agua Potable Segura Todo el Año (*Water*)
- **Fuentes combinadas redundantes:**
  1. **Época de lluvias (Nov–Mar):** Captación masiva en techos de calamina galvanizada/aluzinc (`100 m²` de techo con `1.300 mm/año` captan **`> 100.000 litros/año`**) con **desviador automático de primeras aguas (*first-flush*)** (indispensable tras semanas secas o ceniza de chaqueo) hacia cisternas cerradas de ferrocemento o tanques HDPE opacos (`10.000–30.000 L`) con respiradero en malla milimétrica anti-mosquitos.
  2. **Época seca (May–Oct):** Pozo somero/semisurgente protegido con brocal sanitario sellado (operado con **bomba solar DC sumergible** que llena un tanque elevado durante las horas de sol pico, almacenando **agua por gravedad en vez de gastar baterías caras**) o captación superficial de arroyo/atajado.
- **Tren obligatorio de potabilización multi-etapa (barrera múltiple):**
  - *Etapa 1 (Física):* Sedimentación / prefiltro de grava + **filtro lento de arena biológico (*BioSand*)** o velas cerámicas de gravedad.
  - *Etapa 2 (Química/Adsorción):* Cartucho de **carbón activado granular** (o biocarbón limpio de madera dura producido en nuestra propia estufa TLUD y lavado/activado térmicamente) para retirar olor, sabor y compuestos orgánicos.
  - *Etapa 3 (Desinfección Microbiológica Final):* **Hervido vigoroso (1 min)** en Estufa Cohete/Biogás, **Pasteurización Solar (`≥ 65 °C` por 6 min con WAPI)** en días despejados o **SODIS en botellas PET** (`6 h` sol pleno) / cloración dosificada de respaldo.

#### Pilar 2 — Energía Eléctrica Fotovoltaica + Respaldo Híbrido (*Power*)
- **Arquitectura central `24 V` o `48 V` DC:**
  - **Campo solar sobredimensionado `+20–25%` por clima tropical:** compensa pérdidas por temperatura de celda (`60–65 °C` en techo reduce voltaje/potencia `~10–15%`) y bruma de humo en septiembre–octubre; montaje con `10–15 cm` de ventilación trasera.
  - **Reguladores MPPT + Inversor de Onda Senoidal Pura (`220 V / 50 Hz`):** separación inteligente entre cargas críticas `12/24 V DC` directas (iluminación LED, router, radios, bombeo, refrigeración DC eficiente) e inversor AC para electrodomésticos, herramientas y Olla de Presión Eléctrica al mediodía.
  - **Almacenamiento LiFePO4 (DIY prismático + BMS inteligente vs. estación portátil):** instalado en cuarto fresco, seco y sombreado (`< 32 °C`), nunca bajo techo de chapa sin aislar.
  - **Generador de respaldo para temporales tropicales prolongados (4–7 días cerrados):** generador compacto (idealmente *dual-fuel* gasolina/GLP o adaptado a biogás en finca con ganado) conectado a un **cargador AC→DC de alta corriente** para recargar el banco LiFePO4 al `80%` en solo `2–3 horas` a carga óptima (ahorrando 70% de combustible frente a dejar el generador encendido todo el día), con rotación semestral de combustible estabilizado.
  - **Blindaje eléctrico tropical:** descargadores de sobretensión **`SPD` Tipo 2 en DC y AC**, jabalina de puesta a tierra real mejorada para suelo seco, fusibles/breakers DC por rama y gabinetes **`IP65`** sellados contra hormigas, avispas y humedad.

#### Pilar 3 — Alimentos: Producción Tropical, Crianza Menor y Conservación de Baja Energía (*Food*)
- **Producción resiliente de calorías y proteínas:**
  - **Camas elevadas drenadas (`30–40 cm`) + cobertura (*mulch*) + media sombra (`35–50%`):** evitan pudrición radicular en aguaceros de verano y frenan la insolación extrema; foco en cultivos calóricos adaptados al Llano (**yuca, plátano/guineo, camote, maíz, frejol cumanda/caupí, zapallo, maní, chaya, moringa, papaya y cítricos**).
  - **Guardado de semillas en trópico húmedo:** secado a la sombra ventilada y sellado hermético en frascos de vidrio oscuros con **sílica gel regenerable o ceniza/arroz tostado seco** (sin esto, a `80% HR` las semillas pierden germinación en 3–4 meses).
  - **Crianza menor multifuncional:** **gallinas criollas rústicas** (huevos, carne, control de insectos), **patos criollos** (excelentes en zonas húmedas de Beni/Santa Cruz, muy resistentes), conejos o **acuicultura extensiva (pacú / tambaquí / tilapia)** en atajado/estanque.
- **Los 4 pilares de conservación con mínima o nula electricidad:**
  1. **Deshidratación solar indirecta (con malla anti-insectos y tiro térmico):** charque de res/pescado, rodajas de plátano, mango, yuca/chivé, tomate y hierbas.
  2. **Envasado casero seguro (*Home Canning* — regla estricta de pH):** baño de agua hirviendo (`99 °C` en el Llano) **únicamente** para alimentos ácidos (`pH < 4,6`: frutas, mermeladas, escabeches en vinagre); **olla enlatadora de presión con manómetro (`116–121 °C` / `10–11 PSI`) obligatoria** para carnes, pescado, caldos y verduras sin acidez (única barrera segura contra esporas de *Clostridium botulinum*).
  3. **Fermentación láctica adaptada al calor (`25–30 °C`):** repollo/chucrut, pepinos, yuca, ajíes picantes con salmuera ajustada (`2,5–3,5%` de sal sin yodo) para fermentar seguro sin pudrición.
  4. **Cocción térmica (Olla Bruja) + Despensa de granos secos hermética:** almacenamiento de arroz, maíz, frejol, chivé y sal en **bidones HDPE con aro hermético, bolsas Mylar con absorbedores de `O₂` o botellas PET de 2–3 L llenas al tope**, eliminando oxígeno para impedir **gorgojos** y hongos productores de aflatoxinas.

#### Pilar 4 — Vivienda Bioclimática y Clima Pasivo (*Shelter & Climate*)
- **Regla de diseño:** resolver el **85% del confort térmico con física pasiva** antes de encender un ventilador:
  1. **Orientación Este–Oeste y galerías/aleros profundos (`1,5–2,0 m` — *veranda cruceña/beniana*):** sombrea muros todo el año y permite cocinar, trabajar y secar ropa al aire libre incluso bajo lluvia torrencial.
  2. **Cubierta fría ventilada:** techo claro/reflectivo de alta pendiente (evacua lluvias intensas) + cámara de aire ventilada + barrera radiante/aislante bajo calamina y altura interior libre `≥ 2,80–3,20 m`.
  3. **Piso elevado sobre pilotes o zócalo ventilado (`40–100 cm` según cota de inundación) + ventilación cruzada con mosquiteros al 100%:** aísla de barro, inundaciones estacionales, termitas y serpientes.
  4. **Escudo contra *Surazos* (May–Ago):** carpintería y postigos herméticos en la fachada **Sur** para cerrar el paso al viento polar húmedo de `10–12 °C` sin perder la ventilación Norte/Noroeste el resto del año.

#### Pilar 5 — Saneamiento Ecológico, Aguas Grises e Inocuidad Alimentaria (*Sanitation & Hygiene*)
- **Excretas seguras según nivel freático del terreno:**
  - *Terrenos con napa freática alta o inundables (Beni, riberas, zonas bajas):* **Baño Seco Ecológico con Separación de Orina (UDDT) elevado de doble cámara alterna**, usando mezcla secante local (**aserrín + ceniza + polvo de biocarbón TLUD** = cero olor y cero moscas) y maduración `≥ 6–12 meses` antes de uso forestal.
  - *Terrenos altos bien drenados (napa `≥ 2 m` bajo fondo de zanja):* cámara séptica biodigestora hermética + campo de infiltración situado **`≥ 30 m` aguas abajo** de cualquier pozo de agua.
- **Aguas grises sin charcos ni mosquitos:** **Trampa de grasas** registrable en salida de cocina → **biofiltro de grava subsuperficial / círculo de plátanos, guineos, cañas y achiras** (el agua circula *bajo* una capa de grava/mulch, por lo que los mosquitos *Aedes* no pueden oviponer y las musáceas producen racimos todo el año).
- **Protocolo estricto de higiene e inocuidad en cortes eléctricos (Regla de las 4–6 horas):**
  - Mantener puertas cerradas y termómetro interno en heladera/freezer.
  - **En el calor del Llano (`30–35 °C`), una heladera sin energía supera los `5 °C` en `~4 horas`:** cualquier carne fresca, ave, pescado, leche/queso fresco o comida cocida que permanezca sin refrigeración segura por **más de 4 a 6 horas (tope máximo absoluto de descarte: 6 horas sin cadena de frío)** debe **descartarse sin probar** (o procesarse preventivamente mediante cocción completa/charqueado *antes* de llegar a las 4 horas si se prevé un apagón largo).
  - En freezer lleno cerrado (`24–48 h`), solo recongelar o cocinar de inmediato alimentos que aún conserven **cristales de hielo** o midan `≤ 4–5 °C` en el centro.

#### Pilar 6 — Comunicaciones, Mapas Offline y Radio Malla (*Comms & Navigation*)
- **Capa 1 — Navegación y Biblioteca 100% sin señal:** **Organic Maps** y **OsmAnd** con mapas offline completos de Bolivia (rutas rurales, ríos, topografía y waypoints GPS de pozos/vecinos) + **Kiwix** (`Appropedia`, `WikiMed ES`, `Wikipedia ES`, `iFixit`) + copia local de `offgrid-home-lab` y carpeta impresa plastificada.
- **Capa 2 — Red Malla Digital Local sin Torres (Meshtastic / LoRa `915 MHz`):** nodos portátiles de ultrabajo consumo (`< 0,5 W`) vinculados por Bluetooth al celular + **1 nodo repetidor solar autónomo** en el punto más alto de la propiedad (mástil/árbol de `8–12 m`), creando chat de texto cifrado y rastreo GPS familiar a `5–30+ km` sin pagar suscripción.
- **Capa 3 — Voz por Radio de Dos Vías (VHF / UHF / HF):** handies **VHF/UHF** para coordinación inmediata finca–vehículo–vecinos (`2–10 km`, con antena base externa colineal en techo que triplica el alcance) y radioafición **VHF 2 m / HF 40–80 m** (licencia ATT Bolivia) para enlace regional cuando colapsan fibra óptica y torres celulares.
- **Capa 4 — Enlace Satelital SOS:** comunicador satelital bidireccional compacto (tipo Garmin inReach o mensajería satelital directa) reservado para emergencias médicas o avisos críticos fuera de toda cobertura en Beni, Pando o Chiquitanía.

### Mapa de Sinergias Circulares en la Finca del Llano

```text
[Techo Fresco / Veranda (Pilar 4)] ──► Capta 100.000+ L/año lluvia ──► [Cisterna + BioSand + Carbón TLUD (Pilar 1)]
        │                                                                        │
        ▼                                                                        ▼
[Paneles FV + MPPT + LiFePO4 (Pilar 2)] ──► Bomba DC a tanque alto      Agua potable cocina/higiene
        │                               ──► Nodo Solar Meshtastic (Pilar 6)      │
        ▼                                                                        ▼
[Estufa TLUD / Cohete + Olla Bruja] ──► Biocarbón ──► Baño Seco UDDT + Trampa Grasas/Biofiltro Plátanos (Pilar 5)
        ▲                                  │
        │ (2–3 h/día Biogás limpio)        ▼ (Biochar cargado en Biol = Terra Preta)
[Biodigestor Tubular Tropical] ◄── Estiércol diario ◄── [Gallinas / Patos / Peces + Camas Elevadas (Pilar 3)]
```

---

## 6. Backlog Recomendado de Próximos GitHub Issues (Para Crear tras Aprobación)

Se recomienda abrir este lote ordenado de **10 Issues atómicos** alineados con el nuevo **Master Roadmap v2.0**:

1. **`[Content/QA]: Modernizar Investigación 01 a MDX Nivel 0 y sincronizar enlaces internos (Lección 01, Lab Index y Guía Offline)`** *(Prioridad Alta — cierra hallazgos `P0-CONT-01` y `P1-CONT-02`)*.
2. **`[Platform/UX]: Pulir impresión PDF de calculadoras/glosario filtrado, contraste WCAG oscuro, i18n de Modo Estudio y data-pagefind-ignore`** *(Prioridad Alta — cierra hallazgos `P0` y `P1` de Frontend/Print)*.
3. **`[Compendium/PDFs]: Integrar Pack Nuclear de 12 PDFs Open-Source verificados (57 MB) en public/library/pdfs/ + ATTRIBUTION.md + Release library-v1.0`** *(Prioridad Alta — Fase 2 cierre de biblioteca offline real)*.
4. **`[i18n]: Paridad base en Inglés (/en/roadmap, /en/courses/cooking-offgrid CourseProgress y campos analogyEn/boliviaNoteEn en glosario)`** *(Prioridad Media — Fase 2 bilingüe)*.
5. **`[Course 02 / Pilar 2]: Energía Eléctrica Solar FV Off-Grid + LiFePO4 + Protecciones SPD/IP65 + Generador de Respaldo (Urbano y Campo)`** *(Prioridad Alta — Fase 3)*.
6. **`[Course 03 / Pilar 1]: Agua Potable 365 Días en el Llano — Captación Pluvial, Pozo con Bombeo Solar DC, BioSand y Pasteurización/SODIS`** *(Prioridad Alta — Fase 3)*.
7. **`[Course 04 / Pilar 3]: Producción Tropical (Camas Elevadas, Semillas, Crianza Menor ↔ Biodigestor) y Conservación (Envasado, Deshidratación, Fermentación, Granos Herméticos)`** *(Prioridad Media — Fase 4)*.
8. **`[Course 05 / Pilar 5]: Saneamiento Ecológico (Baño Seco UDDT / Séptico), Biofiltro de Aguas Grises con Musáceas e Inocuidad en Apagones (Regla 4–6 h)`** *(Prioridad Media — Fase 4)*.
9. **`[Course 06 / Pilar 4]: Vivienda Bioclimática Pasiva en el Trópico Boliviano — Aleros, Techo Ventilado, Pilotes y Protección contra Surazos`** *(Prioridad Media — Fase 5)*.
10. **`[Course 07 / Pilar 6]: Comunicaciones y Navegación sin Torres — Mapas Offline Bolivia, Radio Malla Meshtastic Solar, VHF/UHF/HF y SOS Satelital`** *(Prioridad Media — Fase 5)*.
