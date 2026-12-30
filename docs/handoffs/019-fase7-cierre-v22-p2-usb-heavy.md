# Handoff 019 — Cierre v2.2 (Release Candidate de Pruebas): 100% P2 Carbon + Guía QA + USB Heavy Offline

- **Fecha:** 2026-12-30
- **Versión:** v2.2 (Release Candidate listo para pruebas del usuario)
- **Alcance completado:**
  1. **`[P2-I18N-07]` cerrado al 100%:**
     - `src/components/CourseProgress.astro`: prop bilingüe `lang?: 'es' | 'en'` con textos y `localStorage` sincronizados en ES y EN.
     - `src/components/PdfLibraryCatalog.astro`: ajuste menor en `getPageLabel()`.
     - 7 nuevas páginas índice en inglés (`src/content/docs/en/courses/{solar,water,food,sanitation,shelter,comms,health}-offgrid/index.mdx`) + `src/content/docs/en/compendium/biblioteca-pdf.mdx` + `en/courses/cooking-offgrid/index.mdx` actualizado con `lang="en"`.
  2. **Filtro por formato en Compendio:**
     - `src/components/CompendiumCatalog.astro`: selector `#comp-format` (`DIY/Local`, `Repo Git`, `Kiwix .zim`, `PDF`, `Web`) con badges visuales y layout responsive.
  3. **`[P2-VALID-08]` cerrado al 100%:**
     - `src/data/compendium.json`: los 3 enlaces legacy `www.fao.org/3/` migrados a bitstreams directos verificados `%PDF-` en `openknowledge.fao.org`, y `downloadablePdf` corregido en portales HTML.
     - `scripts/check-compendium.mjs`: `--live` extendido para verificar también los 23 `mirrorUrl` de `pdf-library.json` y Cloudflare R2 vía `--r2 <url>` o `PUBLIC_PDF_BASE_URL`.
  4. **Guía de Pruebas QA (`src/content/docs/guia-pruebas-qa.mdx`):**
     - Checklist imprimible de 4 bloques (sitio web + móvil/PDF + R2, FlashDrive USB 100% offline, plan de 3 fines de semana para pruebas físicas del `Issue #2`, y registro en bitácora).
  5. **Sistema USB Heavy Offline (`scripts/build-usb-heavy.mjs` + descarga Pack Estándar):**
     - Nuevo comando `npm run build:usb-heavy` (perfiles `standard` y `full`, reanudable, 0 binarios en Git).
     - Descargado y verificado con `SHA256SUMS_HEAVY.txt` (23/23 OK) en `flashdrive-dist/` (`3.6 GB` total):
       - **3/3 Kiwix `.zim` (`2.7 GB`):** `wikipedia_es_medicine_maxi_2026-10.zim` (447 MB), `medlineplus.gov_es_all_2024-12.zim` (1.65 GB), `appropedia_en_all_maxi_2026-02.zim` (555 MB).
       - **5/5 APKs Android (`283 MB`):** F-Droid, Kiwix Android 4.1.0, Meshtastic v2.8.6, Organic Maps, Briar.
       - **15/16 Repos Git Open-Source (`.tar.gz`, `388 MB`):** todos excepto `codeberg-comaps` (HTTP 504 transitorio en Codeberg; reintentable automáticamente con `npm run build:usb-heavy`).
       - **23/23 PDFs (`202 MB`) + 195 páginas web compiladas (`31 MB`).**

## Próximo paso (Usuario)
- Iniciar pruebas siguiendo `/offgrid-home-lab/guia-pruebas-qa/`, copiar `flashdrive-dist/` (`3.6 GB`) a un pendrive USB (≥ 8 GB) y registrar las primeras mediciones reales en `Issue #2`.
