# Atribución y Licencias de la Biblioteca PDF de Terceros (`offgrid-home-lab`)

> **Última verificación:** 2026-12-30 · **Catálogo maestro:** `src/data/pdf-library.json` (16 manuales open-source: 8 ES + 8 EN · `184,62 MB` totales).

---

## 1. Separación Legal Crítica (Código Propio vs. Manuales de Terceros)

1. **Cero binarios en Git:** El repositorio Git de `offgrid-home-lab` **NO aloja archivos `.pdf` binarios** dentro del historial de Git. Únicamente almacena el índice estructurado (`src/data/pdf-library.json`), enlaces verificados a espejos oficiales y scripts automatizados para sincronizar un bucket agnóstico S3/Cloudflare R2 (`scripts/sync-pdfs-r2.mjs`) o generar un pendrive USB offline (`scripts/build-flashdrive.mjs`).
2. **Obras separadas e independientes:** Cada uno de los 16 manuales PDF referenciados o empaquetados en un espejo R2 o FlashDrive offline pertenece exclusivamente a sus autores e instituciones originales y **conserva íntegramente su propia licencia original**.
3. **No contaminación de licencias:** Ninguna licencia permisiva aplicada al código o textos originales de `offgrid-home-lab` reemplaza, debilita ni anula las condiciones (`BY`, `NC`, `SA`, `ND` o Dominio Público) de los PDFs de terceros.
4. **Redistribución íntegra sin modificaciones:** Cuando se descargan o empaquetan estos PDFs en un bucket personal R2 o en un FlashDrive educativo de emergencia, todos los archivos se conservan **íntegros, bit-a-bit, sin alteraciones, sin recorte de portadas ni eliminación de avisos de copyright**, verificables mediante `SHA256SUMS.txt`.

---

## 2. Avisos Obligatorios por Régimen de Licencia

### A. Dominio Público Federal de EE. UU. (`17 U.S.C. § 105`)
Aplica a publicaciones oficiales de agencias federales estadounidenses (**NREL / US DOE**, **USDA / NCHFP**, **US DHS / CISA**). Son de dominio público en EE. UU. y de libre copia, impresión y redistribución educativa.
- **Descargo de responsabilidad:** La inclusión o referencia de publicaciones de NREL, DOE, USDA o CISA en `offgrid-home-lab` **no implica respaldo, patrocinio ni afiliación** por parte del Gobierno de los Estados Unidos ni de ninguna de sus agencias.

### B. Creative Commons `CC-BY-SA 3.0 Unported`
Aplica a la *Guía de Instalación de Sistemas Fotovoltaicos Domiciliarios (SFD)* de **GIZ / EnDev / Energypedia**.
- Permite copiar, redistribuir e imprimir con atribución obligatoria y enlace a la licencia (`https://creativecommons.org/licenses/by-sa/3.0/`). Al distribuirse como archivo independiente dentro de una biblioteca documental, el PDF mantiene `CC-BY-SA 3.0` sin imponer cláusula *ShareAlike* al resto del código fuente del sitio web.

### C. Creative Commons `CC-BY-NC-SA 3.0 IGO` (FAO — Naciones Unidas)
Aplica a los tres manuales oficiales de la **FAO** (`as400s.pdf`, `i3247s.pdf`, `i3846s.pdf`).
- **Restricción No Comercial (`NC`):** Su redistribución en espejos R2 o memorias USB es válida exclusivamente para fines **educativos, personales, comunitarios y sin fines de lucro**. Quien bifurque (*fork*) este proyecto o genere copias USB **NO puede vender estos PDFs ni usarlos con fines comerciales** sin permiso previo por escrito de la FAO.
- **Descargo obligatorio de la FAO:** *"Las denominaciones empleadas y la presentación del material en estos documentos no implican la expresión de ninguna opinión por parte de la Organización de las Naciones Unidas para la Alimentación y la Agricultura (FAO). La FAO no respalda ni patrocina a `offgrid-home-lab`, sus sitios derivados ni ningún producto o servicio aquí mencionado."*

### D. Creative Commons `CC-BY-NC-ND 3.0` (RedBioLAC / Universidad Regional Amazónica IKIAM)
Aplica al libro *Biodigestores Tubulares: Guía de Diseño y Manual de Instalación* (`L-IKIAM-000005.pdf`, Jaime Martí-Herrero).
- **Restricción No Comercial y Sin Derivadas (`NC-ND`):** Solo se permite redistribuir el PDF **completo, idéntico al original y sin fines comerciales**. Está prohibido modificar su contenido o vender copias.

### E. Acceso Abierto Institucional y Datos Abiertos Públicos
Aplica a publicaciones técnicas de acceso abierto de **Aprovecho Research Center / PCIA / US EPA**, **INTI Argentina / SuSanA**, **SEDATU / CONAVI (Gobierno de México)**, **UN-Habitat** y **Eawag / Sandec**. Se redistribuyen únicamente de forma íntegra, gratuita y no comercial citando la fuente oficial y su URL original.

---

## 3. Tabla Completa de Atribución (16 Manuales Verificados)

| # | Archivo (`r2Key`) | Título e Institución | Idioma | Paquete | Tamaño | Licencia | URL Oficial Verificada |
| :---: | :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| 1 | `pdfs/aprovecho-principios-diseno-estufas-lena-es.pdf` | *Principios de Diseño para Estufas de Cocción con Leña* — Aprovecho / PCIA / EPA | ES | Core | `1,07 MB` | Open Educational Grant (EPA/PCIA) | `https://aprovecho.org/?paybox_id=140` |
| 2 | `pdfs/aprovecho-design-principles-wood-stoves-en.pdf` | *Design Principles for Wood Burning Cook Stoves* (`EPA-402-K-05-004`) — Aprovecho / EPA | EN | Core | `1,02 MB` | US EPA / PCIA Open Access | `https://aprovecho.org/?paybox_id=77` |
| 3 | `pdfs/aprovecho-clean-burning-cookstoves-2021-pt1-en.pdf` | *Clean Burning Biomass Cookstoves* (2nd Ed., Pt. 1) — Aprovecho Research Center | EN | Core | `7,05 MB` | Open Access (Aprovecho) | `https://aprovecho.org/?paybox_id=146` |
| 4 | `pdfs/fao-manual-biogas-as400s-es.pdf` | *Manual de Biogás* (`as400s`) — FAO / MINENERGÍA / PNUD / GEF | ES | Core | `2,85 MB` | `CC-BY-NC-SA 3.0 IGO` | `https://openknowledge.fao.org/server/api/core/bitstreams/3763f13e-2295-42c6-902a-37477a406719/content` |
| 5 | `pdfs/giz-guia-instalacion-sfd-es.pdf` | *Guía de Instalación de SFD* (2013) — GIZ / EnDev / Energypedia | ES | Core | `6,15 MB` | `CC-BY-SA 3.0 Unported` | `https://energypedia.info/images/0/0b/Gu%C3%ADa_de_instalaci%C3%B3n_de_SFD_-_2013.pdf` |
| 6 | `pdfs/nrel-pv-storage-om-best-practices-73822-en.pdf` | *Best Practices for O&M of PV & Energy Storage Systems* (`NREL/TP-7A40-73822`) — NREL / Sandia | EN | Core | `4,56 MB` | Public Domain (`17 U.S.C. § 105`) | `https://docs.nlr.gov/docs/fy19osti/73822.pdf` |
| 7 | `pdfs/fao-captacion-agua-lluvia-i3247s-es.pdf` | *Captación y Almacenamiento de Agua de Lluvia* (`i3247s`) — FAO | ES | Core | `4,66 MB` | `CC-BY-NC-SA 3.0 IGO` | `https://openknowledge.fao.org/server/api/core/bitstreams/74ed2270-a914-48e1-a744-c27788fe9f36/content` |
| 8 | `pdfs/inti-susana-saneamiento-seco-orina-es.pdf` | *Saneamiento Ecológico: Baño Seco con Separación de Orina* — INTI Argentina / SuSanA `#2583` | ES | Core | `8,25 MB` | Open Access Institucional | `https://www.susana.org/_resources/documents/default/3-2583-7-1466149548.pdf` |
| 9 | `pdfs/usda-home-canning-guide01-principles-en.pdf` | *USDA Complete Guide to Home Canning — Guide 1* (`AIB-539`) — USDA / NCHFP | EN | Core | `3,62 MB` | Public Domain (`17 U.S.C. § 105`) | `https://nchfp.uga.edu/papers/guide/GUIDE01_HomeCan_rev0715.pdf` |
| 10 | `pdfs/conavi-vivienda-bioclimatica-calido-es.pdf` | *Criterios Técnicos para una Vivienda Adecuada* — SEDATU / CONAVI México | ES | Core | `8,23 MB` | Datos Abiertos / Libre Uso Público | `https://www.gob.mx/cms/uploads/attachment/file/496218/CriteriosTecnicosParaUnaViviendaAdecuada.pdf` |
| 11 | `pdfs/cisa-auxfog-auxiliary-comms-en.pdf` | *Auxiliary Communications Field Operations Guide* (`AUXFOG v1.1`) — US DHS / CISA | EN | Core | `3,27 MB` | Public Domain (`17 U.S.C. § 105`) | `https://www.cisa.gov/sites/default/files/publications/AUXFOG%2520June%25202016%2520-%2520508%2520Reviewed%2520-%2520Final%2520%25282-16-17%2529.pdf` |
| 12 | `pdfs/cisa-nifog-2-02-radio-interop-en.pdf` | *National Interoperability Field Operations Guide* (`NIFOG v2.02`, Dic 2024) — US DHS / CISA | EN | Core | `6,42 MB` | Public Domain (`17 U.S.C. § 105`) | `https://www.cisa.gov/sites/default/files/2024-12/NIFOG%202.02_508%20FINAL%20VERSION%2012%2003%202024.pdf` |
| 13 | `pdfs/redbiolac-ikiam-biodigestores-tubulares-es.pdf` | *Biodigestores Tubulares: Guía de Diseño y Manual de Instalación* (`L-IKIAM-000005`) — RedBioLAC / IKIAM | ES | Pesado | `28,29 MB` | `CC-BY-NC-ND 3.0` | `https://repositorio.ikiam.edu.ec/jspui/bitstream/RD_IKIAM/351/1/L-IKIAM-000005.pdf` |
| 14 | `pdfs/unhabitat-sustainable-building-tropical-climates-en.pdf` | *Sustainable Building Design for Tropical Climates* — UN-Habitat | EN | Pesado | `30,46 MB` | UN-Habitat Open Access | `https://unhabitat.org/sites/default/files/download-manager-files/Sustainable%20Building%20Design%20for%20Tropical%20Climates_1.pdf` |
| 15 | `pdfs/fao-una-huerta-para-todos-i3846s-es.pdf` | *Una Huerta para Todos: Manual de Auto-Instrucción* (`i3846s`) — FAO | ES | Pesado | `32,39 MB` | `CC-BY-NC-SA 3.0 IGO` | `https://openknowledge.fao.org/server/api/core/bitstreams/a7b544d0-a107-4616-a05e-f88a2de6a7ce/content` |
| 16 | `pdfs/eawag-sandec-sodis-manual-2016-en.pdf` | *SODIS Manual: Guidance on Solar Water Disinfection* (2016) — Eawag / Sandec | EN | Pesado | `36,33 MB` | Eawag / Sandec Open Access | `https://www.sodis.ch/methode/anwendung/ausbildungsmaterial/dokumente_material/sodismanual_2016.pdf` |

---

## 4. Contacto para Retiro o Corrección de Atribución

Si eres titular de derechos de alguno de los materiales listados y consideras que una atribución requiere ajuste o retiro del catálogo de referencias, abre un Issue en el repositorio oficial `jpvargassoruco/offgrid-home-lab` y se atenderá de inmediato.
