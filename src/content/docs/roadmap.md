---
title: Hoja de Ruta Maestra v2.0 (2026–2028+)
description: Plan progresivo de doble escala (Casa con Patio y Propiedad en el Campo) cubriendo los 6 pilares de autosuficiencia off-grid en el Llano boliviano.
sidebar:
  order: 1
---

El archivo fuente maestro de esta hoja de ruta vive en la raíz del repositorio (`ROADMAP.md`) y guía nuestros **GitHub Issues** y bitácoras de sesión.

## Dos Escalas Progresivas en el Llano Boliviano (Santa Cruz · Beni · Pando)

La versión **v2.0** de la hoja de ruta articula todo el aprendizaje en **dos escalas complementarias** adaptadas al clima cálido-húmedo, la doble estación lluvias/seca y los *surazos* del oriente y norte amazónico de Bolivia:

1. **Escala A — Casa Urbana o Periurbana con Patio/Terraza:** tecnologías compactas, económicas y sin humo molestando a vecinos para resistir desabastecimiento de GLP, cortes eléctricos o fallas de agua/internet.
2. **Escala B — Propiedad en el Campo / Quinta o Finca Autosuficiente:** integración circular completa de los **6 Pilares de Autosuficiencia Off-Grid** para operar los 365 días del año fuera de las redes públicas.

---

## Los 6 Pilares de Autosuficiencia Off-Grid (Urbano → Campo)

| Pilar | Escala A: Casa con Patio | Escala B: Propiedad en el Campo | Fase |
| :--- | :--- | :--- | :--- |
| **1. Agua Potable** | Captación en techo (`1–2,5 m³`) + filtro cerámico + WAPI / SODIS | Cosecha pluvial (`10–30 m³`) + pozo solar DC/arroyo + BioSand + carbón + hervido/UV | **Fase 3** |
| **2. Energía y Calor** | Matriz sin GLP (Curso 01) + Solar FV modular `12/24 V` LiFePO4 + SPD | Biogás co-digestión + Solar FV `24/48 V` LiFePO4 + generador respaldo + SPD/IP65 | **Fase 1 y 3** |
| **3. Alimentos** | Camas/macetas + Olla Bruja + deshidratador solar + despensa básica | Camas drenadas, semillas, aves/peces ↔ biodigestor, envasado, secado, fermentos y granos herméticos | **Fase 1 y 4** |
| **4. Vivienda Pasiva** | Sombra al Oeste, techo claro reflectivo y ventilación cruzada | Galerías `1,5–2 m`, techo ventilado aislado, pilotes anti-inundación/termitas y escudo Sur (*surazos*) | **Fase 5** |
| **5. Saneamiento** | Regla `> 65 °C`, descarte `4–6 h` en apagón y control de mosquitos | Baño seco UDDT o séptico seguro (`≥ 30 m`), trampa de grasas + biofiltro de plátanos e inocuidad | **Fase 4** |
| **6. Comunicaciones** | Kiwix + sitio local (`3-2-1`) + mapas offline Bolivia + radio básica | Organic Maps/OsmAnd, malla LoRa/Meshtastic con nodo solar, radios VHF/UHF/HF y SOS satelital | **Fase 2 y 5** |

---

## Cronograma y Estado Real de Fases (2026–2028+)

| Fase | Horizonte | Estado actual | Entregables y meta verificable |
| :--- | :--- | :--- | :--- |
| **Fase 0** | Dic 2026 | **Completada (100%)** | Plataforma Astro 7 + Starlight bilingüe a costo \$0, Modo Estudio (`Alt+S`), tarjetas móviles e impresión limpia. |
| **Fase 1** | Ene–Mar 2027 | **Teoría/DIY 100% · En Lab** | **Curso 01 completo (6/6 lecciones)** + Investigaciones 01–03 + **7 Guías DIY offline**; en curso medición real `LAB-001` a `LAB-006`. |
| **Fase 2** | Feb–Abr 2027 | **Completada (95% · Falta EN)** | **50 recursos verificados** + **62 términos A–Z** + Guía `3-2-1` + **Biblioteca PDF (16 manuales ES/EN · bucket Cloudflare R2 aprovisionado + FlashDrive en 1 comando)** + QA P0/P1 cerrado. |
| **Fase 3** | Abr–Ago 2027 | **En curso (Solar 100% · Falta Agua y Movilidad)** | **Investigación 04 (PVGIS/AETN)** + **Curso 02 completo (6/6 + 2 simuladores + 2 Guías DIY)** listos; siguiente: **Curso 03 (Agua 365d)** e **Investigación 05 (Movilidad Eléctrica)**. |
| **Fase 4** | Sep–Dic 2027 | Planificada | **Curso 04 (Huerta tropical, crianza menor ↔ biogás, envasado, secado, fermentos y granos herméticos)** y **Curso 05 (Baño seco UDDT, aguas grises y regla 4–6 h)**. |
| **Fase 5** | Ene–May 2028 | Planificada | **Curso 06 (Vivienda bioclimática pasiva tropical y surazos)** y **Curso 07 (Mapas offline Bolivia, Meshtastic solar, VHF/UHF/HF y SOS satelital)**. |
| **Fase 6** | Jun–Dic 2028 | Planificada | **Simulacros reales** (7 días sin GLP, 72 h apagón eléctrico y 7 días operación rural 6 pilares) + **Manual Maestro Offline v2.0**. |

---

## Sinergias Circulares del Llano (Por qué los 6 Pilares se Multiplican)

En una propiedad rural o periurbana de Santa Cruz, Beni o Pando, diseñar los 6 pilares juntos reduce costos y trabajo diario:

1. **Crianza menor ↔ Biodigestor ↔ Suelo fértil (*Terra Preta*):** Gallinas, patos o conejos aportan el estiércol diario que estabiliza el biodigestor a `25–35 °C` (`2–3 h/día` de gas limpio); el **biol** resultante se mezcla con el **biocarbón** cosechado en tu estufa TLUD y con compost para nutrir camas elevadas y frutales.
2. **Techo bioclimático ↔ Cosecha de lluvia ↔ Biofiltro productivo:** Un techo fresco de amplia galería (`1,5–2 m`) enfría pasivamente la casa, capta más de `100.000 L/año` de agua de lluvia por cada `100 m²` hacia cisternas cerradas, y tras pasar por la cocina (trampa de grasas), las aguas grises riegan subsuperficialmente círculos de plátano y caña sin crear charcos de mosquitos.
3. **Baja energía térmica ↔ Sistema solar compacto:** Al resolver cocción (Olla Bruja + Sol + Biomasa/Biogás), climatización (vivienda pasiva) y conservación de alimentos (deshidratado, envasado, fermentación y granos herméticos) sin derrochar electricidad, tu banco solar **LiFePO4** + generador de respaldo puede ser **3 veces más económico** y cubrir sin estrés agua, frío crítico, iluminación, herramientas y tu nodo repetidor **Meshtastic / radios VHF-HF**.

---

## Próximos pasos inmediatos

1. **Crear tu primer FlashDrive autocontenido (Fase 2 operativa):** Ejecuta `npm run build:flashdrive -- --out /ruta/pendrive --pack core` (o conecta tu bucket **Cloudflare R2** gratuito de `10 GB` en [Biblioteca PDF](/offgrid-home-lab/compendium/biblioteca-pdf/)).
2. **Práctica física en domicilio (`Issue #2`):** Ejecutar y documentar `LAB-001` (auditoría GLP) y `LAB-002` (curva térmica de Olla Bruja) usando la ficha imprimible en la [Bitácora de Laboratorio](/offgrid-home-lab/lab/).
3. **Inicio de Fase 3 (Energía Solar FV + Agua Segura 365d):** Avanzar con los Issues del **Curso 02 (Electricidad Solar + LiFePO4 + SPD + Generador de Respaldo)** y **Curso 03 (Agua Potable Todo el Año en Patio y Campo)**.
