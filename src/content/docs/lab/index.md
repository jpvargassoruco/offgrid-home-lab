---
title: Bitácora del Laboratorio Domiciliario
description: Registro de experimentos prácticos, mediciones de temperatura/consumo y validaciones reales en casa y patio.
sidebar:
  label: Bitácora y Plantilla
  order: 1
---

La teoría solo sirve si la validas en tu propia casa. En esta sección registraremos cada prueba real (costos locales en Bs/USD, materiales conseguidos en ferretería, fotos/datos medidos y lecciones aprendidas).

## Experimentos planificados (Fase 1)

| ID | Experimento | Costo estimado | Estado |
| :--- | :--- | :--- | :--- |
| **LAB-001** | Auditoría de consumo de GLP y tiempos de cocción (3 días) | 0 Bs | Pendiente |
| **LAB-002** | Prototipo de Olla Bruja (caja + aislante) y curva de temperatura a 1h, 2h y 3h | 20–50 Bs | Pendiente |
| **LAB-003** | Prototipo de Estufa Cohete o TLUD en patio + prueba de hervido de 2 L de agua | 80–250 Bs | Pendiente |
| **LAB-004** | Prototipo de Horno Solar de caja/panel + prueba de temperatura máxima en patio | 100–350 Bs | Pendiente |

---

## Plantilla para registrar un experimento

Copia esta estructura al crear un archivo nuevo (ej. `src/content/docs/lab/001-olla-bruja.md`):

```markdown
---
title: "LAB-00X: [Nombre del experimento]"
description: "[Resumen de 1 línea]"
---

- **Fecha y Ciudad:** YYYY-MM-DD · [Ciudad, Bolivia]
- **Clima / Temperatura ambiente:** [ej. 31 °C, parcialmente nublado]
- **Issue vinculado:** `#X`
- **Costo total:** [XX Bs / XX USD]

## 1. Hipótesis y objetivo
...

## 2. Materiales locales y herramientas
...

## 3. Mediciones reales
| Tiempo | Temperatura / Medición | Observación |
| :--- | :--- | :--- |
| 0 min | ... | ... |

## 4. Conclusiones y qué mejorar en la iteración 2
...
```
