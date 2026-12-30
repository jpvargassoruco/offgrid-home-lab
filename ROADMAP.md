# Hoja de Ruta Maestra v2.1 — Off-Grid Home Lab (2026–2028+)

**Objetivo central:** Alcanzar resiliencia energética y autosustentabilidad integral en el **Llano / Trópico boliviano (Santa Cruz, Beni, Pando)** mediante una ruta progresiva de **doble escala** ante escenarios de escasez o encarecimiento de GLP, combustibles líquidos, cortes eléctricos, brotes sanitarios o caída de telecomunicaciones:

- **Escala A — Casa Urbana / Periurbana con Patio o Terraza:** soluciones compactas, de bajo costo y mínimo humo compatibles con vecinos cercanos y redes intermitentes.
- **Escala B — Propiedad en el Campo / Quinta o Finca Autosuficiente:** autonomía completa todo el año (época seca vs. época de lluvias y *surazos*) integrando los **7 Pilares Fundamentales de Autosuficiencia Off-Grid** (**8 Cursos completos · 22 Guías DIY · 97 Recursos · 23 PDFs · 108 Términos Bilingües**).

**Principios rectores:**
1. **Arquitectura circular y redundante:** nunca depender de una sola fuente; conectar residuos, agua, energía y alimentos en ciclos cerrados donde el subproducto de un sistema alimenta al siguiente.
2. **Primero física pasiva, después equipos complejos:** aislamiento, retención térmica, sombra, ventilación cruzada y gravedad antes de sobredimensionar baterías o motores.
3. **Aprender haciendo y midiendo:** cada curso teórico deriva en prototipos reales validados en `src/content/docs/lab/` con precios fechados en Bolivia (Bs / USD).
4. **Costo \$0 en plataforma y 100% offline/imprimible:** cursos Nivel 0, planos SVG, calculadoras locales, repositorio Git ultraliviano (`< 10 MB`), índice maestro de PDFs open-source para **Cloudflare R2** (`10 GB` gratis, `0` egreso) y generador de **FlashDrive 100% autocontenido**.

---

## Mapa de los 7 Pilares × Doble Escala (Urbana vs. Campo)

| Pilar Off-Grid | Escala A: Casa con Patio | Escala B: Propiedad en el Campo | Fase principal |
| :--- | :--- | :--- | :--- |
| **1. Agua Segura 365d** | Lluvia en techo (`1–2,5 m³`) + filtro cerámico + WAPI/SODIS/hervido | Cosecha pluvial (`10–30 m³`) + pozo solar DC/arroyo + BioSand + carbón + desinfección | **Fase 3** |
| **2. Energía y Cocción** | Matriz sin GLP (Curso 01) + Solar FV modular `12/24 V` LiFePO4 + SPD | Biogás co-digestión + Solar FV `24/48 V` LiFePO4 + generador de respaldo + SPD/IP65 | **Fase 1 y 3** |
| **3. Alimentos** | Macetohuerto/camas + Olla Bruja + deshidratador solar + despensa | Camas drenadas, semillas, aves/peces ↔ biodigestor, *canning*, secado, fermentos y granos herméticos | **Fase 1 y 4** |
| **4. Vivienda y Clima** | Sombra en patio/oeste, techo reflectivo y ventilación cruzada | Diseño bioclimático pasivo: galerías `1,5–2 m`, techo ventilado, pilotes y cierre contra *surazos* | **Fase 5** |
| **5. Saneamiento e Higiene** | Regla `> 65 °C`, descarte `4–6 h` en apagón, control de mosquitos | Baño seco UDDT o séptico seguro, trampa de grasas + biofiltro de plátanos e inocuidad estricta | **Fase 4** |
| **6. Comunicaciones** | Kiwix + este sitio offline (`3-2-1`) + mapas offline Bolivia + radio | Organic Maps/OsmAnd, nodo solar LoRa/Meshtastic, radios VHF/UHF/HF y mensajero satelital SOS | **Fase 2 y 5** |
| **7. Salud Tropical** | Botiquín isotérmico IP65, SRO OMS (`6:1/2`), tarjetas rojas dengue (cero AINEs) | Trauma/hemorragias, irrigación de heridas, protocolo ofídico (*Bothrops*), camilla y evacuación `MIST` | **Fase 5 (v2.1)** |

---

## Fase 0 — Fundación y Plataforma Bilingüe (Dic 2026) · *Completada (100%)*

- [x] Definir identidad (`offgrid-home-lab`) y enfoque climático en el Llano boliviano.
- [x] Inicializar plataforma estática bilingüe (ES/EN) con **Astro 7 + Starlight + Pagefind offline**.
- [x] Configurar despliegue gratuito automático con **GitHub Actions + GitHub Pages**.
- [x] Establecer gobernanza continua: `ROADMAP.md`, `SESSION_STATE.md`, `docs/handoffs/`, `AGENTS.md`, `docs/WORKFLOW.md` y plantillas de Issues.
- [x] Implementar Modo Estudio (`Alt+S`), tablas responsivas en tarjetas móviles (`<= 820px`) y hoja de estilos de impresión limpia (`src/styles/print.css`).

---

## Fase 1 — Cocción sin Gas (GLP) en el Llano Boliviano (Ene – Mar 2027) · *Curso y Guías 100% Completos · En Práctica Lab*

*Meta práctica:* Reducir la dependencia de garrafas de GLP en **60–90%** todo el año (sol intenso en época seca May–Sep y temporales en época de lluvias Nov–Mar).

- [x] **Investigaciones 01–03:** Matriz de alternativas al GLP, comparativa Cohete vs. TLUD (+ precios Bolivia Dic 2026) y viabilidad numérica honesta de biodigestor en el Llano (`25–35 °C`).
- [x] **Curso 01 completo (6/6 lecciones Nivel 0 + 6 simuladores offline + 14 diagramas SVG):**
  - *L01:* Estrategia híbrida de cocción · *L02:* Olla Bruja (`< 50 Bs`), regla `> 65 °C` y recetario de 50 platos bolivianos · *L03:* Cocinas solares CooKit y Doble Caja (`11°–18° S`) + pasteurización de agua · *L04:* Estufas Cohete y TLUD sin humo + biocarbón · *L05:* Biogás doméstico y biol · *L06:* Cocción eléctrica eficiente (EPC vs. Inducción) y Matriz Anual de 12 meses.
- [x] **7 Guías DIY 100% Offline e Imprimibles:** Olla Bruja, Horno Solar de Caja, Cocina Panel CooKit, Estufa Cohete 16 Ladrillos, Gasificadora TLUD, Leñero Seco Tropical y Biodigestor Tambor 200 L + Filtro H₂S.
- [x] **Pulido QA Fase 1:** Modernizar `01-alternativas-glp-llano.mdx` a Nivel 0, armonizar precios Dic 2026 y sincronizar enlaces cruzados y `lab/index.mdx` (`LAB-005`, `LAB-006` y ficha de campo imprimible).
- [ ] **Laboratorio domiciliario (`Issue #2`):** Medir y registrar en `src/content/docs/lab/` la auditoría de GLP (`LAB-001`), curva térmica de Olla Bruja (`LAB-002`) y al menos 1 prototipo solar o de biomasa (`LAB-003`/`LAB-004`).

---

## Fase 2 — Compendio Abierto, Biblioteca PDF en Repo y Paridad Bilingüe (Feb – Abr 2027) · *Completada (100%)*

*Meta práctica:* Consolidar **50+ recursos gratuitos verificados (ES/EN)**, alojar los manuales open-source esenciales en almacenamiento gratuito R2/USB para descarga sin internet externo y asegurar paridad base en inglés.

- [x] Ampliar `src/data/compendium.json` a **97 recursos verificados** (30 locales offline + 67 enlaces profundos HTTP 200 incluyendo repositorios GitHub/GitLab/Codeberg y Kiwix `.zim`) y Glosario A–Z a **108 términos bilingües completos**.
- [x] Validación automática en CI (`npm run check:compendium` con verificación de rutas en disco + `pdf-library.json` y `npm run check:links`) + Guía `guia-archivo-offline.mdx` (carpeta en papel, Kiwix `.zim` y respaldo `3-2-1`).
- [x] **Biblioteca PDF Open-Source (Repo `< 10 MB` + Cloudflare R2 + FlashDrive Autocontenido):** Índice maestro `src/data/pdf-library.json` con **23 PDFs verificados (10 ES + 13 EN · `73,76 MB` Core · `201,23 MB` Completo)**, bucket gratuito `offgrid-home-lab-pdfs` aprovisionado en Cloudflare R2 (`r2.dev` + CORS + `SHA256SUMS.txt` verificados + workflow Actions listo para `PUBLIC_PDF_BASE_URL`), `ATTRIBUTION_AND_LICENSES.md`, `npm run sync:r2` y `npm run build:flashdrive` (con fix de ruta base `/offgrid-home-lab/`).
- [x] **Mejoras UX/Print P0–P1 aplicadas (Auditorías 001 y 002):** Impresión completa de filtros/calculadoras en `print.css`, contraste WCAG AA oscuro, i18n/breakpoint de Modo Estudio, `aria-live`/`aria-controls`, `data-pagefind-ignore` y `CourseProgress` en `/en/courses/cooking-offgrid/`.
- [x] **Paridad EN completada (`#11`):** Publicado `/en/roadmap`, portada `/en/` actualizada y `analogyEn` / `boliviaNoteEn` completados en **108/108 términos** del glosario (renderizados en `Term.astro` y `GlossaryDirectory.astro`).

---

## Fase 3 — Agua Potable 365 Días, Energía Solar FV + Respaldo y Movilidad (Abr – Ago 2027) · *Completada (100%)*

*Meta práctica:* Garantizar **agua segura todo el año (Pilar 1)** y **autonomía eléctrica tropical escalable (Pilar 2)** tanto en casa urbana como en propiedad rural, más movilidad ligera sin gasolina.

- [x] **Investigación 04 (`#13` — Pilar 2 Solar Tropical y Normativa Bolivia):** Auditoría eléctrica real (`Wh/día` y picos `W` para 3 perfiles), radiación mensual PVGIS/Global Solar Atlas en Santa Cruz/Trinidad/Cobija, derating térmico (`35–40 °C`) y humo de chaqueo (`Ago–Oct`), precios locales Dic 2026 y Generación Distribuida **AETN (DS 4477 / DS 5167 + protección anti-isla)**.
- [x] **Curso 02 completo (`#14` — 6/6 lecciones Nivel 0 + 2 simuladores offline + 8 diagramas SVG + 2 Guías DIY):** Diseño modular `12 V / 24 V / 48 V`, paneles, MPPT, inversores onda senoidal pura `220 V / 50 Hz`, bancos **LiFePO4** (DIY prismático con BMS + *top balancing* vs. estaciones portátiles), protecciones obligatorias (**SPD DC/AC, puesta a tierra, IP65**), integración eficiente de **generador de respaldo dual-fuel** + cargador AC-DC, plan modular en 3 fases y Guías DIY (*Caja 12 V 100 Ah LiFePO4* y *Tablero IP65 SPD*).
- [x] **Curso 03 completo (`#15` — Pilar 1 Agua Potable 365 Días: 6/6 lecciones + 2 simuladores offline + 8 diagramas SVG + 2 Guías DIY):** Balance hídrico bimodal del Llano (lluvias Nov–Mar vs. seca Jul–Sep), cálculo de techos, **desviador de primeras lluvias (*first-flush*)**, cisternas cerradas anti-mosquitos, **pozos con bombeo solar DC a tanque elevado por gravedad (`TDH`)**, tren multi-etapa (**sedimentación → BioSand / Cerámico + Carbón → Hervido / WAPI / SODIS / Cloración**) y Guías DIY (*First-Flush PVC 4"* y *Filtro Cerámico 2 Baldes + Capas BioSand*).
- [x] **Investigación 05 (`#16` — Movilidad Eléctrica Ligera sin Gasolina):** Matemática real `Wh/km` y `Bs/100 km`, conversión DIY (*Hub* vs. *Mid-Drive*), *cargo bikes* / remolques, seguridad térmica `LiFePO4` vs. `NMC` a `38 °C`, tropicalización `IP65` y recarga directa desde el sistema solar del Curso 02.

---

## Fase 4 — Alimentos Tropicales, Conservación de Baja Energía y Saneamiento Ecológico (Sep – Dic 2027) · *Completada (100%)*

*Meta práctica:* Cerrar el ciclo biológico agua–alimento–nutrientes (**Pilares 3 y 5**) adaptando producción, conservación sin cadena de frío vulnerable e higiene al calor húmedo del Llano.

- [x] **Curso 04 completo (`#17` — Pilar 3 Producción Agroecológica y Conservación de Baja Energía: 6/6 lecciones + `FoodPantryPlanner` + 4 SVG + 2 Guías DIY):**
  - *Producción en patio y finca:* Camas elevadas drenadas (`30–40 cm`) + *Terra Preta* (biocarbón TLUD + compost + biol), 8 cultivos calóricos del Trópico, **guardado hermético de semillas criollas (`< 8%`)** y **crianza menor integrada** acoplada por co-digestión al biodigestor.
  - *Conservación y despensa tropical:* **Deshidratador solar indirecto DIY (`< 280 Bs`)**, **envasado seguro (*home canning*)** diferenciando baño María (`pH ≤ 4,6`) vs. olla de presión con manómetro (`116–121 °C` contra botulismo), **fermentación láctica** en clima cálido (`25–35 °C`) y **sellado hermético de granos secos (`< 12%`)** contra gorgojos y aflatoxinas (*DIY `< 150 Bs`*).
- [x] **Curso 05 completo (`#18` — Pilar 5 Saneamiento Ecológico, Aguas Grises e Inocuidad en Apagones: 6/6 lecciones + `SanitationOutagePlanner` + 4 SVG + 2 Guías DIY):**
  - *Saneamiento sin contaminar pozos:* **Baño seco compostero con separación de orina (UDDT de doble cámara + kit emergencia `< 220 Bs`)** vs. sistema séptico bicámara seguro (`≥ 30 m` aguas abajo del agua potable y `≥ 1,5 m` sobre napa freática).
  - *Aguas grises y vectores:* **Trampa de grasas DIY** + **biofiltro subsuperficial con círculos de plátano/cañas (`< 260 Bs`)** (cero charcos y cero cría de mosquitos *Aedes aegypti*).
  - *Inocuidad alimentaria estricta:* Protocolo de zona de peligro (`5–60 °C`) y **regla innegociable de apagón eléctrico en el Trópico** (descarte obligatorio tras `4–6 horas` sin frío en heladera `> 5 °C`; gestión preventiva de freezer `24–48 h` y rescate antes de la hora 4).

---

## Fase 5 (v2.1) — Vivienda Bioclimática, Comunicaciones Off-Grid y Salud Tropical (Ene – May 2028) · *Completada (100%)*

*Meta práctica:* Asegurar habitabilidad térmica pasiva sin depender de aire acondicionado (**Pilar 4**), coordinación/navegación autónoma cuando caen las redes (**Pilar 6**) y primeros auxilios/prevención prehospitalaria en el Trópico boliviano (**Pilar 7**).

- [x] **Curso 06 completo (`#19` — Pilar 4 Vivienda Bioclimática y Clima Pasivo para el Llano: 6/6 lecciones + `ShelterPassivePlanner` + 4 SVG + 2 Guías DIY):** Física pasiva antes de climatización mecánica, orientación Este–Oeste, **galerías/verandas profundas (`1,5–2 m`)**, techos reflectivos con cámara de aire ventilada y barrera radiante (*DIY `~35–65 Bs/m²`*), ventilación cruzada con malla mosquitera integral, elevación sobre pilotes/zócalo contra inundaciones y *turiro*, y **cerramiento Sur contra *surazos*** (*DIY `< 180 Bs/ventana`*).
- [x] **Curso 07 completo (`#20` — Pilar 6 Comunicaciones, Navegación y Conocimiento sin Torres: 6/6 lecciones + `CommsLinkPlanner` + 4 SVG + 2 Guías DIY):** Cartografía vectorial 100% offline de Bolivia (**Organic Maps / OsmAnd** + brújula y mapa físico plastificado + Kiwix `.zim` — *DIY `< 200 Bs`*), plan familiar **PACE**, despliegue de **red malla LoRa / Meshtastic (`915 MHz`)** con **nodo repetidor solar IP65** (*DIY `~450–680 Bs`*), radios de dos vías (**VHF/UHF** y fundamentos **HF NVIS** con normativa ATT Bolivia) y mensajeros satelitales SOS.
- [x] **Curso 08 completo (Pilar 7 Salud Comunitaria y Primeros Auxilios en el Trópico Boliviano: 6/6 lecciones + `HealthRehydrationTriagePlanner` + 4 SVG + 3 Guías DIY):** Botiquín isotérmico IP65 (`< 26–28 °C`), **SRO estándar OMS (`6:1/2`)**, control de hemorragias e irrigación de heridas en humedad tropical, dengue (signos de alarma y prohibición estricta de AINEs), golpe de calor vs. *surazo*, protocolo ofídico (*Bothrops*, cero torniquete/corte/succión) y plan de evacuación médica con reporte `MIST` (`LAB-018` y `LAB-019`).

---

## Fase 6 — Simulacros Operativos (Urbano y Campo) y Manual Maestro Offline v2.1 (Jun – Dic 2028)

*Meta práctica:* Estresar todos los sistemas integrados (**7 Pilares**) en condiciones reales antes de cualquier crisis prolongada.

- [ ] **Simulacro Urbano 1 (Cocción):** 7 días continuos cocinando con **0 GLP** combinando Olla Bruja, Sol, Biomasa limpia y/o EPC.
- [ ] **Simulacro Urbano 2 (Apagón Integral 72 h):** Corte eléctrico simulado aplicando respaldo LiFePO4, protocolo sanitario de heladera (`< 4–6 h`), potabilización de agua, botiquín IP65 (`LAB-018`) y enlace por radio/malla offline.
- [ ] **Simulacro Rural / Campo 3 (7 Días 7 Pilares + Evacuación `LAB-019`):** Operación autónoma integral documentando balance real de agua (lluvia/pozo filtrado), energía solar + generador, cocina/conservación, baño seco/aguas grises, red Meshtastic/VHF y protocolo de evacuación médica.
- [ ] Publicar el **Manual Maestro Integrado de Autosuficiencia para el Llano Boliviano — Edición Casa con Patio y Propiedad en el Campo (v2.1)** y el **FlashDrive Maestro v2.1 (23 PDFs + 8 Cursos)** verificado 100% en Modo Avión.
