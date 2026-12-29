# Handoff 010 — Recetario Offline de 50 Platos Bolivianos en Lección 02 (Olla Bruja)

- **Fecha:** 2026-12-29
- **Rama:** `main`
- **Fase activa:** Fase 1 — Cocción sin gas (GLP) en el Llano boliviano
- **Solicitud de usuario:** Ampliar la Sección 5 (*Tabla de cocción para comidas cotidianas en Bolivia*) de la Lección 02 a 50 ejemplos reales.

---

## 1. Resumen ejecutivo (qué se logró)

- Se creó una base de datos estructurada **100% offline** (`src/data/haybox-recipes.json`) con **50 platos cotidianos bolivianos y del Llano**, divididos en **6 categorías**:
  1. **Arroces, Granos y Pastas (10):** arroz blanco, arroz con queso cruceño, majadito de charque, majadito de pollo/pato, arroz integral, quinua, pesq'e, trigo pelado, mote de maíz y fideos.
  2. **Legumbres y Menestras (8):** lentejas, frijol rojo/negro (con aviso obligatorio de fitohemaglutinina), frijol cumanda/carioca, garbanzos, arveja partida, haba seca, soya y guiso de poroto con carne.
  3. **Sopas y Caldos (10):** locro de gallina, locro carretero, sopa de maní, sopa de verduras, sopa de quinua, chairo paceño, lagwa de choclo, caldo blanco/hueso, crema de zapallo y sopa de pescado (surubí/pacú/sábalo).
  4. **Carnes, Pollo y Guisos (10):** estofado de pollo, picante de pollo, saice tarijeño, estofado de res, keperí/carne dura al jugo, fricasé de cerdo, albóndigas, pollo desmenuzado, lengua/mondongo y pescado sudado.
  5. **Tubérculos, Verduras y Huevos (6):** yuca, papa, camote, choclo, plátano verde/maduro (para masaco) y huevos duros en tanda.
  6. **Desayunos, Bebidas y Postres (6):** avena, api morado/blanco, arroz con leche, tojorí/mazamorra, mocochinchi y compota de fruta.
- Se creó el componente **`src/components/HayboxRecipeBook.astro`** con buscador instantáneo offline, selector por categoría con conteo, tabla equilibrada de **6 columnas** (tarjetas verticales automáticas en móvil `≤ 820px`) y expansión forzada de los 50 platos en `@media print` (`src/styles/print.css`).
- Se integró directamente en la Sección 5 de `src/content/docs/courses/cooking-offgrid/02-olla-bruja-retencion-termica.mdx`.

---

## 2. Archivos creados y modificados

- `src/data/haybox-recipes.json` *(nuevo — 50 recetas bolivianas)*
- `src/components/HayboxRecipeBook.astro` *(nuevo — buscador/filtro offline + tabla 6 columnas)*
- `src/content/docs/courses/cooking-offgrid/02-olla-bruja-retencion-termica.mdx` *(Sección 5 ampliada a 50 platos)*
- `src/styles/print.css` *(garantiza impresión completa de las 50 filas aunque haya filtro activo)*
- `SESSION_STATE.md`

---

## 3. Estado de verificación

- [x] `npm run check:compendium` (23 recursos válidos)
- [x] `npm run build` exitoso con Node 24 (39 páginas generadas e indexadas con Pagefind)
- [x] Publicado en `main`
