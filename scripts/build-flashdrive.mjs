#!/usr/bin/env node
/**
 * Off-Grid Home Lab — Self-Contained USB FlashDrive Builder
 * Zero external npm dependencies (Node 20+/24 ESM).
 *
 * Usage:
 *   node scripts/build-flashdrive.mjs [options]
 *
 * Options:
 *   --out <path>        Destination directory (default: ./flashdrive-dist)
 *   --pack core|all     PDF bundle: "core" (19 PDFs, 73.76 MB) or "all" (23 PDFs, 201.23 MB)
 *   --r2-base <url>     Optional R2/S3 public base URL (falls back to PUBLIC_PDF_BASE_URL, then mirrorUrl)
 *   --skip-build        Use existing dist/ without running `npm run build`
 *   --dry-run           Validate manifest, check dist/, print exact plan & tree, exit 0 without downloading
 *   --help, -h          Show this help message
 */

import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(ROOT_DIR, 'src', 'data', 'pdf-library.json');
const ATTRIBUTION_PATH = path.join(ROOT_DIR, 'public', 'library', 'ATTRIBUTION_AND_LICENSES.md');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const VALID_PILLARS = new Set([
	'cooking',
	'biogas',
	'solar',
	'water',
	'food',
	'shelter',
	'sanitation',
	'comms',
	'health',
]);

const PILLAR_TITLES = {
	cooking: 'Cocción sin Gas y Biomasa',
	biogas: 'Biogás y Biodigestores',
	solar: 'Energía Solar FV y Baterías',
	water: 'Agua Potable y Captación Pluvial',
	food: 'Alimentos, Huerto y Conservación',
	shelter: 'Vivienda Bioclimática Tropical',
	sanitation: 'Saneamiento Ecológico (UDDT)',
	comms: 'Comunicaciones y Radio de Emergencia',
	health: 'Salud Tropical y Primeros Auxilios',
};

function printHelp() {
	console.log(`Off-Grid Home Lab — Generador de FlashDrive USB 100% Autocontenido

Uso:
  node scripts/build-flashdrive.mjs [opciones]

Opciones:
  --out <ruta>        Carpeta destino (por defecto: ./flashdrive-dist)
  --pack core|all     Paquete de PDFs: "core" (19 PDFs · 73,76 MB) o "all" (23 PDFs · 201,23 MB)
  --r2-base <url>     URL base de Cloudflare R2 / S3 (opcional; si falla usa mirrorUrl oficial)
  --skip-build        Usa dist/ existente sin ejecutar "npm run build"
  --dry-run           Valida manifiesto, verifica dist/ e imprime plan y árbol sin descargar nada
  --help, -h          Muestra esta ayuda

Ejemplos:
  node scripts/build-flashdrive.mjs --dry-run
  node scripts/build-flashdrive.mjs --out /media/usuario/USB_OFFGRID --pack core
  node scripts/build-flashdrive.mjs --out /media/usuario/USB_OFFGRID --pack all --r2-base https://pdfs.tu-dominio.org
`);
}

function parseCliArgs() {
	const { values } = parseArgs({
		options: {
			out: { type: 'string', default: './flashdrive-dist' },
			pack: { type: 'string', default: 'core' },
			'r2-base': { type: 'string' },
			'skip-build': { type: 'boolean', default: false },
			'dry-run': { type: 'boolean', default: false },
			help: { type: 'boolean', short: 'h', default: false },
		},
		strict: true,
		allowPositionals: false,
	});

	if (values.help) {
		printHelp();
		process.exit(0);
	}

	if (values.pack !== 'core' && values.pack !== 'all') {
		console.error(`Error: --pack debe ser "core" o "all" (recibido: "${values.pack}").`);
		process.exit(1);
	}

	const r2Base = (values['r2-base'] || process.env.PUBLIC_PDF_BASE_URL || '')
		.trim()
		.replace(/\/+$/, '');

	return {
		outDir: path.resolve(process.cwd(), values.out),
		pack: values.pack,
		r2Base,
		skipBuild: values['skip-build'],
		dryRun: values['dry-run'],
	};
}

function validateManifest(entries) {
	if (!Array.isArray(entries) || entries.length === 0) {
		throw new Error('src/data/pdf-library.json debe ser un arreglo JSON no vacío.');
	}

	const requiredStringFields = [
		'id',
		'filename',
		'title',
		'organization',
		'language',
		'pillar',
		'tier',
		'license',
		'licenseUrl',
		'attribution',
		'r2Key',
		'mirrorUrl',
		'summaryEs',
		'summaryEn',
		'verifiedAt',
	];

	const seenIds = new Set();
	const seenFilenames = new Set();
	const errors = [];

	for (const [idx, item] of entries.entries()) {
		const prefix = `Entrada #${idx + 1} (${item?.id || 'sin-id'})`;
		for (const field of requiredStringFields) {
			if (typeof item?.[field] !== 'string' || item[field].trim() === '') {
				errors.push(`${prefix}: falta campo string "${field}".`);
			}
		}
		if (typeof item?.sizeMB !== 'number' || Number.isNaN(item.sizeMB) || item.sizeMB <= 0) {
			errors.push(`${prefix}: "sizeMB" debe ser número > 0.`);
		}
		if (!Array.isArray(item?.linkedPages)) {
			errors.push(`${prefix}: "linkedPages" debe ser un arreglo.`);
		}
		if (item?.language !== 'es' && item?.language !== 'en') {
			errors.push(`${prefix}: "language" inválido ("${item?.language}").`);
		}
		if (!VALID_PILLARS.has(item?.pillar)) {
			errors.push(`${prefix}: "pillar" inválido ("${item?.pillar}").`);
		}
		if (item?.tier !== 'core' && item?.tier !== 'heavy') {
			errors.push(`${prefix}: "tier" inválido ("${item?.tier}").`);
		}
		if (item?.mirrorUrl && !/^https?:\/\//.test(item.mirrorUrl)) {
			errors.push(`${prefix}: "mirrorUrl" debe empezar con http:// o https://.`);
		}
		if (seenIds.has(item?.id)) {
			errors.push(`${prefix}: "id" duplicado.`);
		}
		if (seenFilenames.has(item?.filename)) {
			errors.push(`${prefix}: "filename" duplicado.`);
		}
		seenIds.add(item?.id);
		seenFilenames.add(item?.filename);
	}

	if (errors.length > 0) {
		throw new Error(`Errores de validación en pdf-library.json:\n  - ${errors.join('\n  - ')}`);
	}
}

async function getDirStats(dirPath) {
	if (!fs.existsSync(dirPath)) {
		return { exists: false, files: 0, bytes: 0 };
	}
	let files = 0;
	let bytes = 0;
	async function walk(current) {
		const entries = await fsp.readdir(current, { withFileTypes: true });
		for (const entry of entries) {
			const full = path.join(current, entry.name);
			if (entry.isDirectory()) {
				await walk(full);
			} else if (entry.isFile()) {
				const st = await fsp.stat(full);
				files += 1;
				bytes += st.size;
			}
		}
	}
	await walk(dirPath);
	return { exists: true, files, bytes };
}

async function isValidPdfFile(filePath) {
	try {
		const st = await fsp.stat(filePath);
		if (st.size < 1024) return false;
		const fh = await fsp.open(filePath, 'r');
		try {
			const buf = Buffer.alloc(5);
			await fh.read(buf, 0, 5, 0);
			return buf.toString('latin1') === '%PDF-';
		} finally {
			await fh.close();
		}
	} catch {
		return false;
	}
}

async function computeSha256(filePath) {
	const hash = crypto.createHash('sha256');
	const stream = fs.createReadStream(filePath);
	for await (const chunk of stream) {
		hash.update(chunk);
	}
	return hash.digest('hex');
}

async function downloadToFile(url, destPath, timeoutMs = 120000) {
	const partPath = `${destPath}.part`;
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), timeoutMs);

	try {
		const res = await fetch(url, {
			redirect: 'follow',
			signal: controller.signal,
			headers: {
				'User-Agent': 'Mozilla/5.0 (compatible; offgrid-home-lab-flashdrive/1.0)',
			},
		});

		if (!res.ok || !res.body) {
			throw new Error(`HTTP ${res.status} ${res.statusText}`);
		}

		await fsp.mkdir(path.dirname(destPath), { recursive: true });
		const outStream = fs.createWriteStream(partPath);
		await pipeline(Readable.fromWeb(res.body), outStream);

		const valid = await isValidPdfFile(partPath);
		if (!valid) {
			await fsp.rm(partPath, { force: true });
			throw new Error('El archivo descargado no tiene cabecera binaria %PDF- válida');
		}

		await fsp.rename(partPath, destPath);
		const st = await fsp.stat(destPath);
		return st.size;
	} catch (err) {
		await fsp.rm(partPath, { force: true }).catch(() => {});
		throw err;
	} finally {
		clearTimeout(timer);
	}
}

async function downloadWithFallback(item, destPath, r2Base) {
	const candidates = [];
	if (r2Base) {
		candidates.push({ label: 'R2/S3', url: `${r2Base}/${item.r2Key}` });
	}
	candidates.push({ label: 'Espejo Oficial', url: item.mirrorUrl });

	let lastErr = null;
	for (const source of candidates) {
		for (let attempt = 1; attempt <= 2; attempt++) {
			try {
				const bytes = await downloadToFile(source.url, destPath);
				return { bytes, sourceLabel: source.label, sourceUrl: source.url };
			} catch (err) {
				lastErr = err;
				console.warn(
					`  [reintento ${attempt}/2] Falló ${source.label} para ${item.filename}: ${err.message}`
				);
			}
		}
	}
	throw new Error(`No se pudo descargar ${item.filename}: ${lastErr?.message || 'error desconocido'}`);
}

function escapeHtml(str) {
	return String(str)
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;');
}

function generateOfflineHtml({ pack, generatedAt, bundledItems, totalBytes, siteIncluded }) {
	const grouped = new Map();
	for (const item of bundledItems) {
		if (!grouped.has(item.pillar)) grouped.set(item.pillar, []);
		grouped.get(item.pillar).push(item);
	}

	const sectionsHtml = Array.from(grouped.entries())
		.map(([pillar, items]) => {
			const pillarTitle = PILLAR_TITLES[pillar] || pillar;
			const cards = items
				.map(
					(item) => `
        <article class="card">
          <div class="badges">
            <span class="badge ${item.tier === 'core' ? 'core' : 'heavy'}">${item.tier === 'core' ? 'Core' : 'Pesado'}</span>
            <span class="badge">${item.language.toUpperCase()}</span>
            <span class="badge">${(item.actualBytes / (1024 * 1024)).toFixed(2)} MB</span>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p class="org">${escapeHtml(item.organization)}</p>
          <p class="summary">${escapeHtml(item.summaryEs)}</p>
          <p class="license"><strong>Licencia:</strong> ${escapeHtml(item.license)}</p>
          <p class="hash"><code>SHA-256: ${item.sha256.slice(0, 16)}…</code></p>
          <a class="btn" href="${escapeHtml(item.relativePath)}" target="_blank">Abrir PDF local</a>
        </article>`
				)
				.join('\n');

			return `
    <section class="pillar">
      <h2>${escapeHtml(pillarTitle)} (${items.length})</h2>
      <div class="grid">${cards}</div>
    </section>`;
		})
		.join('\n');

	const totalMB = (totalBytes / (1024 * 1024)).toFixed(2);

	return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Off-Grid Home Lab — Biblioteca Offline (FlashDrive)</title>
  <style>
    :root {
      color-scheme: light dark;
      --bg: #f8fafc;
      --card: #ffffff;
      --text: #0f172a;
      --muted: #475569;
      --border: #cbd5e1;
      --accent: #0f766e;
      --core: #15803d;
      --heavy: #b45309;
    }
    @media (prefers-color-scheme: dark) {
      :root {
        --bg: #0f172a;
        --card: #1e293b;
        --text: #f1f5f9;
        --muted: #94a3b8;
        --border: #334155;
        --accent: #14b8a6;
        --core: #4ade80;
        --heavy: #fbbf24;
      }
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
    }
    header {
      background: var(--card);
      border-bottom: 1px solid var(--border);
      padding: 1.5rem 1.25rem;
    }
    .wrap { max-width: 1120px; margin: 0 auto; padding: 1.25rem; }
    h1 { margin: 0 0 0.35rem; font-size: 1.65rem; }
    .meta { color: var(--muted); font-size: 0.92rem; margin: 0; }
    .banner {
      background: var(--card);
      border: 1px solid var(--border);
      border-left: 4px solid var(--accent);
      border-radius: 0.65rem;
      padding: 1rem 1.15rem;
      margin-bottom: 1.5rem;
    }
    .banner code {
      background: rgba(127,127,127,0.16);
      padding: 0.1rem 0.35rem;
      border-radius: 0.25rem;
    }
    .pillar { margin-bottom: 2rem; }
    .pillar h2 {
      border-bottom: 1px solid var(--border);
      padding-bottom: 0.35rem;
      font-size: 1.25rem;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
      gap: 1rem;
    }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 0.65rem;
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
    }
    .card h3 { margin: 0.15rem 0 0; font-size: 1rem; line-height: 1.35; }
    .org, .license, .hash { margin: 0; font-size: 0.82rem; color: var(--muted); }
    .summary { margin: 0; font-size: 0.88rem; }
    .badges { display: flex; flex-wrap: wrap; gap: 0.35rem; }
    .badge {
      font-size: 0.72rem;
      font-weight: 700;
      padding: 0.1rem 0.45rem;
      border-radius: 999px;
      border: 1px solid var(--border);
    }
    .badge.core { color: var(--core); border-color: var(--core); }
    .badge.heavy { color: var(--heavy); border-color: var(--heavy); }
    .btn {
      margin-top: auto;
      display: inline-block;
      text-align: center;
      padding: 0.5rem 0.85rem;
      border-radius: 0.45rem;
      background: var(--accent);
      color: #ffffff;
      text-decoration: none;
      font-weight: 600;
      font-size: 0.88rem;
    }
    .btn:hover { opacity: 0.9; }
    footer {
      margin-top: 2rem;
      padding-top: 1rem;
      border-top: 1px solid var(--border);
      color: var(--muted);
      font-size: 0.84rem;
    }
  </style>
</head>
<body>
  <header>
    <div class="wrap" style="padding: 0;">
      <h1>Off-Grid Home Lab — Biblioteca de Emergencia 100% Offline</h1>
      <p class="meta">
        Paquete: <strong>${escapeHtml(pack.toUpperCase())}</strong> ·
        <strong>${bundledItems.length} manuales PDF verificados</strong> (${totalMB} MB) ·
        Generado: ${escapeHtml(generatedAt)}
      </p>
    </div>
  </header>
  <main class="wrap">
    <section class="banner">
      <strong>Cómo usar este FlashDrive sin internet:</strong>
      <ul>
        <li><strong>Manuales PDF (abajo):</strong> haz clic en cualquier botón <em>Abrir PDF local</em>; funcionan directo desde el pendrive sin servidor ni conexión.</li>
        <li><strong>Sitio web interactivo completo (${siteIncluded ? 'incluido en sitio-web/offgrid-home-lab/' : 'no incluido'}):</strong> para usar las calculadoras, el glosario emergente y el buscador offline Pagefind, inicia un servidor local en la carpeta <code>sitio-web/</code>:<br/>
          <code>python3 -m http.server 8080 --directory sitio-web</code> (luego abre <code>http://localhost:8080/</code>, que redirige automáticamente a <code>/offgrid-home-lab/</code>) o <code>npx serve sitio-web</code>.</li>
        <li><strong>Verificación de integridad y licencias:</strong> consulta <a href="library/SHA256SUMS.txt">library/SHA256SUMS.txt</a> y <a href="library/ATTRIBUTION_AND_LICENSES.md">library/ATTRIBUTION_AND_LICENSES.md</a>.</li>
      </ul>
    </section>
    ${sectionsHtml}
    <footer>
      Generado automáticamente por <code>scripts/build-flashdrive.mjs</code> (Off-Grid Home Lab). Todos los manuales de terceros conservan sus licencias originales sin modificaciones.
    </footer>
  </main>
</body>
</html>
`;
}

function generateEmergencyReadme({ pack, generatedAt, bundledItems, totalBytes }) {
	const totalMB = (totalBytes / (1024 * 1024)).toFixed(2);
	return `===============================================================================
OFF-GRID HOME LAB — FLASHDRIVE DE EMERGENCIA 100% AUTOCONTENIDO (SIN INTERNET)
===============================================================================
Generado: ${generatedAt}
Paquete PDF: ${pack.toUpperCase()} (${bundledItems.length} manuales verificados · ${totalMB} MB)

1. ESTRUCTURA DE ESTE PENDRIVE
------------------------------
  ABRIR_OFFLINE.html                 -> Abre este archivo con doble clic en cualquier navegador.
  README_EMERGENCIA.txt              -> Esta guía en texto plano (legible sin navegador).
  sitio-web/index.html               -> Redirección automática a /offgrid-home-lab/ al servir localmente.
  sitio-web/offgrid-home-lab/        -> Sitio web estático completo (cursos, guías DIY, SVGs, Pagefind; entrada: sitio-web/offgrid-home-lab/index.html).
  library/pdfs/<pilar>/<archivo>.pdf -> Manuales técnicos open-source ordenados por pilar.
  library/SHA256SUMS.txt             -> Checksums SHA-256 para verificar que ningún PDF se corrompió.
  library/ATTRIBUTION_AND_LICENSES.md -> Licencias y atribución legal de cada manual de terceros.
  library/manifest.json              -> Inventario JSON con hashes y rutas relativas.

2. ABRIR LOS MANUALES PDF (0 INTERNET, 0 SERVIDOR)
--------------------------------------------------
  - Abre ABRIR_OFFLINE.html en Firefox, Chrome, Edge, Safari o Android.
  - O navega directamente dentro de library/pdfs/<pilar>/ y abre cualquier PDF con tu lector habitual.

3. ABRIR EL SITIO WEB COMPLETO (CALCULADORAS + BUSCADOR PAGEFIND)
-----------------------------------------------------------------
  Porque el sitio usa rutas base (/offgrid-home-lab/) y búsqueda Pagefind, la mejor
  forma de abrirlo en cualquier computadora sin internet es con un servidor local rápido:

  Opción A (Python 3 — incluido en Linux/macOS):
    cd <ruta-del-pendrive>
    python3 -m http.server 8080 --directory sitio-web
    Luego abre: http://localhost:8080/  (redirige automáticamente a /offgrid-home-lab/)

  Opción B (Node.js):
    npx serve sitio-web
    Luego abre la URL local mostrada en pantalla (redirige a /offgrid-home-lab/).

4. VERIFICAR INTEGRIDAD DE LOS PDFs (SHA-256)
---------------------------------------------
  En Linux / macOS:
    cd library && sha256sum -c SHA256SUMS.txt

  En Windows PowerShell:
    Get-FileHash library\\pdfs\\<pilar>\\<archivo>.pdf -Algorithm SHA256

5. RECOMENDACIÓN DE RESGUARDO (CLIMA HÚMEDO / LLANO BOLIVIANO)
--------------------------------------------------------------
  Guarda este pendrive en estuche hermético con un sobre de gel de sílice,
  conserva una copia adicional (regla 3-2-1) y prueba abrir 2 PDFs en Modo Avión
  cada 6 meses (enero y julio).
`;
}

async function main() {
	const opts = parseCliArgs();
	const rawManifest = await fsp.readFile(MANIFEST_PATH, 'utf8');
	const allEntries = JSON.parse(rawManifest);
	validateManifest(allEntries);

	const selected = opts.pack === 'core'
		? allEntries.filter((e) => e.tier === 'core')
		: allEntries;

	const totalManifestMB = selected.reduce((sum, e) => sum + e.sizeMB, 0);
	const esCount = selected.filter((e) => e.language === 'es').length;
	const enCount = selected.filter((e) => e.language === 'en').length;
	const distStats = await getDirStats(DIST_DIR);

	console.log('===================================================================');
	console.log(' Off-Grid Home Lab — FlashDrive Builder (0 dependencias externas)');
	console.log('===================================================================');
	console.log(`Manifiesto validado : ${MANIFEST_PATH} (${allEntries.length} PDFs totales)`);
	console.log(`Paquete seleccionado: ${opts.pack} (${selected.length} PDFs: ${esCount} ES + ${enCount} EN · ${totalManifestMB.toFixed(2)} MB)`);
	console.log(`Destino (--out)     : ${opts.outDir}`);
	console.log(`Origen PDF primario : ${opts.r2Base ? `${opts.r2Base}/pdfs/... (fallback a mirrorUrl)` : 'mirrorUrl institucional verificado'}`);
	console.log(
		`Estado de dist/     : ${
			distStats.exists
				? `PRESENTE (${distStats.files} archivos · ${(distStats.bytes / (1024 * 1024)).toFixed(2)} MB)`
				: 'NO ENCONTRADO (se ejecutará "npm run build" en ejecución normal)'
		}`
	);
	console.log(`Licencias           : ${fs.existsSync(ATTRIBUTION_PATH) ? 'OK (ATTRIBUTION_AND_LICENSES.md)' : 'FALTA'}`);

	if (opts.dryRun) {
		console.log('\n[DRY-RUN] Plan de archivos del FlashDrive (no se descarga ni escribe nada):');
		console.log(`${path.basename(opts.outDir)}/`);
		console.log('├── ABRIR_OFFLINE.html');
		console.log('├── README_EMERGENCIA.txt');
		console.log(`├── sitio-web/  (${distStats.exists ? `${(distStats.bytes / (1024 * 1024)).toFixed(2)} MB actuales` : 'se compilará con npm run build'})`);
		console.log('│   ├── index.html  (redirección automática a /offgrid-home-lab/)');
		console.log('│   └── offgrid-home-lab/  (sitio estático completo con ruta base /offgrid-home-lab/)');
		console.log('└── library/');
		console.log('    ├── ATTRIBUTION_AND_LICENSES.md');
		console.log('    ├── SHA256SUMS.txt');
		console.log('    ├── manifest.json');
		console.log('    └── pdfs/');

		const byPillar = new Map();
		for (const item of selected) {
			if (!byPillar.has(item.pillar)) byPillar.set(item.pillar, []);
			byPillar.get(item.pillar).push(item);
		}

		for (const [pillar, items] of byPillar.entries()) {
			console.log(`        ├── ${pillar}/`);
			for (const item of items) {
				const primary = opts.r2Base ? `${opts.r2Base}/${item.r2Key}` : item.mirrorUrl;
				console.log(`        │   ├── ${item.filename} (${item.sizeMB.toFixed(2)} MB · ${item.language.toUpperCase()} · ${item.tier})`);
				console.log(`        │   │   └─ origen: ${primary}`);
			}
		}

		const estimatedTotalMB = totalManifestMB + (distStats.exists ? distStats.bytes / (1024 * 1024) : 8);
		console.log(`\n[DRY-RUN] Espacio estimado total en USB: ~${estimatedTotalMB.toFixed(2)} MB.`);
		console.log('[DRY-RUN] Validación completada con éxito (exit 0).');
		return;
	}

	// 1. Ensure dist/ exists
	if (!distStats.exists) {
		if (opts.skipBuild) {
			throw new Error('dist/ no existe y pasaste --skip-build. Ejecuta "npm run build" primero o quita --skip-build.');
		}
		console.log('\n[1/5] Compilando sitio estático Astro (npm run build)...');
		const buildRes = spawnSync('npm', ['run', 'build'], {
			cwd: ROOT_DIR,
			stdio: 'inherit',
		});
		if (buildRes.status !== 0) {
			throw new Error(`npm run build falló con código ${buildRes.status}`);
		}
	} else {
		console.log('\n[1/5] Usando dist/ existente...');
	}

	// 2. Copy dist/ to <out>/sitio-web/offgrid-home-lab/ + root redirect index.html
	const siteOutDir = path.join(opts.outDir, 'sitio-web');
	const siteBaseOutDir = path.join(siteOutDir, 'offgrid-home-lab');
	console.log(`[2/5] Copiando sitio estático hacia ${siteBaseOutDir}...`);
	await fsp.mkdir(siteBaseOutDir, { recursive: true });
	await fsp.cp(DIST_DIR, siteBaseOutDir, { recursive: true, force: true });
	await fsp.writeFile(
		path.join(siteOutDir, 'index.html'),
		`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta http-equiv="refresh" content="0; url=/offgrid-home-lab/" />
  <title>Off-Grid Home Lab — Redirigiendo...</title>
</head>
<body>
  <p>Abriendo Off-Grid Home Lab… Si no redirige automáticamente, haz clic en <a href="/offgrid-home-lab/">/offgrid-home-lab/</a>.</p>
</body>
</html>
`,
		'utf8'
	);

	// 3. Copy ATTRIBUTION_AND_LICENSES.md
	const libOutDir = path.join(opts.outDir, 'library');
	await fsp.mkdir(libOutDir, { recursive: true });
	if (fs.existsSync(ATTRIBUTION_PATH)) {
		await fsp.copyFile(ATTRIBUTION_PATH, path.join(libOutDir, 'ATTRIBUTION_AND_LICENSES.md'));
	}

	// 4. Download & verify PDFs
	console.log(`[3/5] Descargando y verificando ${selected.length} PDFs (${opts.pack})...`);
	const bundledItems = [];
	const shaLines = [];
	let totalBytes = 0;

	for (const [idx, item] of selected.entries()) {
		const relFromLib = path.posix.join('pdfs', item.pillar, item.filename);
		const relFromRoot = path.posix.join('library', relFromLib);
		const destPath = path.join(libOutDir, 'pdfs', item.pillar, item.filename);

		let actualBytes;
		let sourceUsed;

		const localCachePath = path.join(ROOT_DIR, '.cache', 'pdf-library', 'pdfs', item.filename);

		if (await isValidPdfFile(destPath)) {
			const st = await fsp.stat(destPath);
			actualBytes = st.size;
			sourceUsed = 'cache-usb';
			console.log(
				`  [${idx + 1}/${selected.length}] OMITIDO (ya verificado %PDF-): ${relFromLib} (${(actualBytes / (1024 * 1024)).toFixed(2)} MB)`
			);
		} else if (await isValidPdfFile(localCachePath)) {
			await fsp.mkdir(path.dirname(destPath), { recursive: true });
			await fsp.copyFile(localCachePath, destPath);
			const st = await fsp.stat(destPath);
			actualBytes = st.size;
			sourceUsed = 'cache-local';
			console.log(
				`  [${idx + 1}/${selected.length}] COPIADO desde caché local: ${relFromLib} (${(actualBytes / (1024 * 1024)).toFixed(2)} MB)`
			);
		} else {
			process.stdout.write(`  [${idx + 1}/${selected.length}] Descargando ${item.filename}... `);
			const dl = await downloadWithFallback(item, destPath, opts.r2Base);
			actualBytes = dl.bytes;
			sourceUsed = dl.sourceLabel;
			console.log(`OK (${(actualBytes / (1024 * 1024)).toFixed(2)} MB desde ${sourceUsed})`);
		}

		const sha256 = await computeSha256(destPath);
		shaLines.push(`${sha256}  ${relFromLib}`);
		totalBytes += actualBytes;

		bundledItems.push({
			...item,
			relativePath: relFromRoot,
			libraryRelativePath: relFromLib,
			actualBytes,
			sha256,
			sourceUsed,
		});
	}

	// 5. Write SHA256SUMS.txt, manifest.json, ABRIR_OFFLINE.html, README_EMERGENCIA.txt
	const generatedAt = new Date().toISOString();
	console.log('[4/5] Generando SHA256SUMS.txt y manifest.json...');
	await fsp.writeFile(path.join(libOutDir, 'SHA256SUMS.txt'), `${shaLines.join('\n')}\n`, 'utf8');
	await fsp.writeFile(
		path.join(libOutDir, 'manifest.json'),
		`${JSON.stringify({ generatedAt, pack: opts.pack, count: bundledItems.length, totalBytes, items: bundledItems }, null, 2)}\n`,
		'utf8'
	);

	console.log('[5/5] Generando ABRIR_OFFLINE.html y README_EMERGENCIA.txt...');
	await fsp.writeFile(
		path.join(opts.outDir, 'ABRIR_OFFLINE.html'),
		generateOfflineHtml({
			pack: opts.pack,
			generatedAt,
			bundledItems,
			totalBytes,
			siteIncluded: fs.existsSync(siteOutDir),
		}),
		'utf8'
	);
	await fsp.writeFile(
		path.join(opts.outDir, 'README_EMERGENCIA.txt'),
		generateEmergencyReadme({
			pack: opts.pack,
			generatedAt,
			bundledItems,
			totalBytes,
		}),
		'utf8'
	);

	console.log('\n===================================================================');
	console.log(` FlashDrive listo en: ${opts.outDir}`);
	console.log(` PDFs verificados   : ${bundledItems.length} (${(totalBytes / (1024 * 1024)).toFixed(2)} MB)`);
	console.log(` Abre offline       : ${path.join(opts.outDir, 'ABRIR_OFFLINE.html')}`);
	console.log('===================================================================');
}

main().catch((err) => {
	console.error(`\n[ERROR] ${err.message}`);
	process.exit(1);
});
