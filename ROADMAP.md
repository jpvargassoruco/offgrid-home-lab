# Hoja de Ruta Maestra — Off-Grid Home Lab (2026–2028)

**Objetivo central:** Alcanzar resiliencia energética y autosustentabilidad progresiva en domicilio (**casa con patio/terraza en el Llano / Trópico boliviano: Santa Cruz, Beni, Pando**) ante posibles escenarios de desabastecimiento o encarecimiento de GLP (gas) y gasolina en 2027–2028.

**Principios rectores:**
1. **Estrategia híbrida y modular:** nunca depender de una sola fuente; combinar bajo costo inmediato con inversiones escalonadas.
2. **Aprender haciendo:** cada módulo teórico deriva en pruebas reales documentadas en el laboratorio domiciliario (`src/content/docs/lab/`).
3. **Costo \$0 en plataforma y conocimiento abierto:** compendio bilingüe (ES/EN), usable offline y alojado gratuitamente en GitHub Pages.
4. **Trazabilidad total:** todo hito se gestiona con GitHub Issues, Handoffs de sesión y registros de decisión.

---

## Fase 0 — Fundación y Plataforma (Dic 2026) · *En curso*

- [x] Definir nombre (`offgrid-home-lab`) y alcance orientado al Llano boliviano.
- [x] Inicializar plataforma web bilingüe (ES/EN) con **Astro + Starlight**.
- [x] Configurar despliegue gratuito automático con **GitHub Actions + GitHub Pages**.
- [x] Establecer sistema de continuidad: `ROADMAP.md`, `SESSION_STATE.md`, `docs/handoffs/`, `AGENTS.md`, `docs/WORKFLOW.md`.
- [x] Crear plantillas de GitHub Issues y etiquetas por tipo/prioridad/fase.
- [x] Poblar primera versión de la base de datos del compendio (`src/data/compendium.json`) con 12 fuentes abiertas verificadas.
- [x] Publicar esqueleto y Lección 1 del **Curso 01: Cocción sin Gas en el Llano Boliviano** + Calculadora interactiva.

---

## Fase 1 — Cocción sin Gas (GLP) en el Llano Boliviano (Ene – Mar 2027) · *Prioridad Alta*

*Meta práctica:* Reducir la dependencia de garrafas de GLP en **60–85%** mediante una matriz híbrida que funcione tanto en **época seca** (sol intenso) como en **época de lluvias** (días nublados).

- [x] **Investigación 01–03 (Fase 1):** Matriz de alternativas al GLP, comparativa Cohete vs TLUD (+ precios Dic 2026) y viabilidad numérica de biodigestor en el Llano.
- [x] **Curso 01 — Lección 2:** *Olla bruja / retención térmica* (física del aislamiento, construcción casera < 50 Bs, recetario de 50 platos bolivianos, pruebas de seguridad alimentaria > 65 °C).
- [x] **Curso 01 — Lección 3:** *Cocina y horno solar de caja / panel* (geometría solar en latitudes 11°–18° S, materiales locales en ferretería, curva de temperatura).
- [x] **Curso 01 — Lección 4:** *Estufas cohete (rocket) y gasificadoras TLUD* (diseño sin humo para patio, uso de podas y biomasa seca local, producción de biocarbón).
- [x] **Curso 01 — Lección 5:** *Biodigestor doméstico en clima tropical* (ventaja del Llano: 25–35 °C permiten digestión mesofílica sin calefacción; cálculo real de residuos orgánicos y producción de metano + DIY 200 L).
- [x] **Curso 01 — Lección 6:** *Cocción eléctrica eficiente (inducción / olla de presión eléctrica) + estrategia híbrida anual* (combinación día soleado vs lluvia).
- [ ] **Laboratorio (Prácticas reales):** Construir y medir al menos 2 prototipos (1. Olla bruja; 2. Cocina solar o estufa cohete) y registrar resultados en `lab/`.

---

## Fase 2 — Compendio Abierto y Base de Datos Estructurada (Feb – Abr 2027)

*Meta práctica:* Construir una biblioteca curada de **50+ recursos gratuitos (ES/EN)** con metadatos estructurados, búsqueda instantánea offline y archivo local de PDFs clave.

- [x] Ampliar `src/data/compendium.json` con taxonomía completa (44 recursos verificados: 12 offline locales + 32 externos HTTP 200 cubriendo cocción, biogás, solar, movilidad, agua, Bolivia y resiliencia).
- [x] Agregar script de validación automática de esquema, IDs/URLs únicos y enlaces en CI (`npm run check:compendium` y `npm run check:links`).
- [x] Crear guía de respaldo offline (`guia-archivo-offline.mdx`: descarga local de PDFs críticos, Kiwix/ZIM de Wikipedia y Appropedia y regla 3-2-1).
- [ ] Traducir al inglés las guías y fichas clave para colaboración abierta.

---

## Fase 3 — Electricidad Solar Fotovoltaica Off-Grid por Fases (Abr – Ago 2027)

*Meta práctica:* Diseñar e implementar autonomía eléctrica progresiva adaptada al calor y tormentas del Llano boliviano.

- [ ] **Investigación 02:** Auditoría energética del hogar + análisis de radiación solar en tu ciudad (PVGIS / Global Solar Atlas) + impacto térmico en paneles y baterías LiFePO4 en el Trópico.
- [ ] **Investigación 03:** Mapeo de proveedores, precios locales y normativa boliviana de Generación Distribuida (AETN).
- [ ] **Curso 02:** *Electricidad Solar Domiciliaria desde Cero* (W/Wh, dimensionamiento de cargas críticas, paneles, reguladores MPPT, baterías LiFePO4, inversores de onda pura, protecciones DC/AC y descargadores contra rayos SPD).
- [ ] **Herramienta interactiva:** Calculadora de dimensionamiento solar por fases (Fase A: comunicaciones/iluminación → Fase B: refrigeración/trabajo → Fase C: respaldo de cocción).

---

## Fase 4 — Movilidad sin Gasolina, Agua y Conservación (Sep – Dic 2027)

*Meta práctica:* Reducir vulnerabilidad ante escasez de gasolina/diésel y reforzar resiliencia doméstica integral.

- [ ] **Investigación 04:** Movilidad eléctrica urbana/periurbana en el Llano (bicicletas eléctricas, kits de conversión, carga con panel solar, autonomía real).
- [ ] **Curso 03:** *Agua, Conservación de Alimentos y Huerto Tropical Resiliente* (captación de agua de lluvia en techo, filtrado cerámico/arena/UV solar SODIS, deshidratador solar, huerto adaptado al calor húmedo).
- [ ] **Laboratorio:** Pruebas de deshidratación solar y captación pluvial.

---

## Fase 5 — Simulacros y Resiliencia Operativa (2028)

*Meta práctica:* Validar el sistema completo antes de cualquier contingencia real.

- [ ] **Simulacro 1:** 7 días cocinando sin GLP (documentando tiempos, comodidad, fallos y ajustes).
- [ ] **Simulacro 2:** 48–72 horas de autonomía eléctrica parcial para cargas críticas.
- [ ] Publicar **Manual Integrado de Resiliencia Domiciliaria para el Llano Boliviano (v1.0)** descargable en PDF/offline.
