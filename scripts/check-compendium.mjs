#!/usr/bin/env node
/**
 * Valida el esquema de src/data/compendium.json y src/data/pdf-library.json,
 * y opcionalmente verifica en vivo (--live) que respondan HTTP 200:
 *   - enlaces externos de compendium.json
 *   - mirrorUrl de pdf-library.json (HEAD con fallback GET Range: bytes=0-63)
 *   - opcionalmente <r2Base>/<r2Key> si existe PUBLIC_PDF_BASE_URL o --r2 <url>
 */
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const dataPath = path.join(rootDir, 'src/data/compendium.json');
const checkLive = process.argv.includes('--live');

let r2Base = (process.env.PUBLIC_PDF_BASE_URL || '').trim();
const r2FlagIdx = process.argv.indexOf('--r2');
if (r2FlagIdx !== -1 && process.argv[r2FlagIdx + 1]) {
	r2Base = process.argv[r2FlagIdx + 1].trim();
} else {
	const r2Eq = process.argv.find((arg) => arg.startsWith('--r2='));
	if (r2Eq) r2Base = r2Eq.slice('--r2='.length).trim();
}
r2Base = r2Base.replace(/\/+$/, '');

const raw = fs.readFileSync(dataPath, 'utf8');
const items = JSON.parse(raw);

if (!Array.isArray(items) || items.length === 0) {
	console.error('ERROR: compendium.json debe ser un array no vacío.');
	process.exit(1);
}

const allowedCategories = new Set([
	'cooking',
	'biogas',
	'solar',
	'mobility',
	'water',
	'food',
	'shelter',
	'comms',
	'health',
	'bolivia',
	'resilience',
]);
const allowedAvailability = new Set(['offline-local', 'online-external']);
const seenIds = new Set();
const seenUrls = new Set();
let errors = 0;

for (const item of items) {
	const prefix = `[${item.id || 'sin-id'}]`;
	if (!item.id || seenIds.has(item.id)) {
		console.error(`${prefix} ID faltante o duplicado.`);
		errors++;
	}
	seenIds.add(item.id);

	if (item.url && seenUrls.has(item.url)) {
		console.error(`${prefix} URL duplicada: ${item.url}`);
		errors++;
	}
	if (item.url) seenUrls.add(item.url);

	for (const field of ['title', 'organization', 'url', 'summaryEs', 'summaryEn', 'verifiedAt']) {
		if (!item[field] || typeof item[field] !== 'string') {
			console.error(`${prefix} Campo requerido faltante o inválido: ${field}`);
			errors++;
		}
	}

	if (!allowedCategories.has(item.category)) {
		console.error(`${prefix} Categoría inválida: ${item.category}`);
		errors++;
	}

	if (!allowedAvailability.has(item.availability)) {
		console.error(`${prefix} availability inválido: ${item.availability}`);
		errors++;
	}

	if (item.availability === 'offline-local' && !item.isInternal) {
		console.error(`${prefix} Un recurso 'offline-local' debe tener isInternal: true y vivir en el repo.`);
		errors++;
	}

	if (item.isInternal && typeof item.url === 'string') {
		const slug = item.url.replace(/^\/offgrid-home-lab\//, '').replace(/\/$/, '');
		const candidates = [
			path.join(rootDir, 'src/content/docs', `${slug}.mdx`),
			path.join(rootDir, 'src/content/docs', `${slug}.md`),
			path.join(rootDir, 'src/content/docs', slug, 'index.mdx'),
			path.join(rootDir, 'src/content/docs', slug, 'index.md'),
			path.join(rootDir, 'public', slug),
		];
		if (!candidates.some((p) => fs.existsSync(p))) {
			console.error(`${prefix} Ruta interna no encontrada en disco: ${item.url}`);
			errors++;
		}
	}

	if (item.availability === 'online-external' && !item.url.startsWith('https://')) {
		console.error(`${prefix} Un enlace externo debe comenzar con https:// (${item.url})`);
		errors++;
	}
}

// Validar también el manifiesto maestro de Biblioteca PDF (R2 / S3 / FlashDrive)
const pdfPath = path.join(rootDir, 'src/data/pdf-library.json');
let pdfs = [];
let pdfCount = 0;
if (fs.existsSync(pdfPath)) {
	pdfs = JSON.parse(fs.readFileSync(pdfPath, 'utf8'));
	if (!Array.isArray(pdfs) || pdfs.length === 0) {
		console.error('ERROR: pdf-library.json debe ser un array no vacío.');
		errors++;
	} else {
		const seenPdfIds = new Set();
		const seenFiles = new Set();
		const allowedPillars = new Set(['cooking', 'biogas', 'solar', 'water', 'food', 'shelter', 'sanitation', 'comms', 'health']);
		const allowedTiers = new Set(['core', 'heavy']);
		for (const pdf of pdfs) {
			const pfx = `[pdf:${pdf.id || 'sin-id'}]`;
			if (!pdf.id || seenPdfIds.has(pdf.id)) {
				console.error(`${pfx} ID PDF faltante o duplicado.`);
				errors++;
			}
			seenPdfIds.add(pdf.id);
			if (!pdf.filename || seenFiles.has(pdf.filename)) {
				console.error(`${pfx} filename faltante o duplicado.`);
				errors++;
			}
			seenFiles.add(pdf.filename);
			if (!allowedPillars.has(pdf.pillar)) {
				console.error(`${pfx} pillar inválido: ${pdf.pillar}`);
				errors++;
			}
			if (!allowedTiers.has(pdf.tier)) {
				console.error(`${pfx} tier inválido: ${pdf.tier}`);
				errors++;
			}
			if (!pdf.mirrorUrl || !pdf.mirrorUrl.startsWith('https://')) {
				console.error(`${pfx} mirrorUrl debe comenzar con https://`);
				errors++;
			}
			if (!pdf.r2Key || typeof pdf.sizeMB !== 'number' || pdf.sizeMB <= 0) {
				console.error(`${pfx} r2Key o sizeMB inválido.`);
				errors++;
			}
		}
		pdfCount = pdfs.length;
	}
}

if (errors > 0) {
	console.error(`\nFalló la validación de esquema con ${errors} error(es).`);
	process.exit(1);
}

console.log(`✓ Esquema válido: ${items.length} recursos verificados${pdfCount ? ` + ${pdfCount} PDFs en pdf-library.json` : ''}.`);

const USER_AGENT = 'Mozilla/5.0 (compatible; OffGridHomeLabLinkChecker/1.0)';

async function fetchWithTimeout(url, options, timeoutMs = 15000) {
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), timeoutMs);
	try {
		return await fetch(url, {
			redirect: 'follow',
			signal: controller.signal,
			...options,
		});
	} finally {
		clearTimeout(timeout);
	}
}

/**
 * Verifica una URL en vivo usando HEAD con fallback a GET Range: bytes=0-63
 * para evitar descargar archivos pesados (ej. > 200 MB en pdf-library.json).
 */
async function checkUrlLive(url, timeoutMs = 15000) {
	try {
		const headRes = await fetchWithTimeout(
			url,
			{
				method: 'HEAD',
				headers: { 'User-Agent': USER_AGENT },
			},
			timeoutMs,
		);
		if (headRes.status >= 200 && headRes.status < 300) {
			return { ok: true, status: headRes.status, method: 'HEAD' };
		}
	} catch {
		// Fallback a GET parcial si el servidor rechaza o cierra HEAD
	}

	try {
		const getRes = await fetchWithTimeout(
			url,
			{
				method: 'GET',
				headers: {
					'User-Agent': USER_AGENT,
					Range: 'bytes=0-63',
				},
			},
			timeoutMs,
		);
		try {
			await getRes.body?.cancel();
		} catch {
			// Ignorar errores al cancelar el stream
		}
		return {
			ok: getRes.status >= 200 && getRes.status < 300,
			status: getRes.status,
			method: 'GET',
		};
	} catch (err) {
		return { ok: false, status: 'ERR', method: 'GET', error: err.message };
	}
}

if (checkLive) {
	console.log('\nVerificando enlaces externos de compendium.json en vivo (HTTP 200)...');
	let linkErrors = 0;

	for (const item of items.filter((i) => !i.isInternal)) {
		const res = await checkUrlLive(item.url);
		if (res.ok) {
			console.log(`  ✓ [${res.status} ${res.method}] ${item.id} -> ${item.url}`);
		} else {
			console.error(`  ✗ [${res.status} ${res.method}] ${item.id} -> ${item.url}${res.error ? ` (${res.error})` : ''}`);
			linkErrors++;
		}
	}

	if (Array.isArray(pdfs) && pdfs.length > 0) {
		console.log(`\nVerificando ${pdfs.length} mirrorUrl de pdf-library.json (HEAD / GET Range: bytes=0-63)...`);
		for (const pdf of pdfs) {
			const res = await checkUrlLive(pdf.mirrorUrl);
			if (res.ok) {
				console.log(`  ✓ [${res.status} ${res.method}] pdf:${pdf.id} -> ${pdf.mirrorUrl}`);
			} else {
				console.error(`  ✗ [${res.status} ${res.method}] pdf:${pdf.id} -> ${pdf.mirrorUrl}${res.error ? ` (${res.error})` : ''}`);
				linkErrors++;
			}
		}

		if (r2Base) {
			console.log(`\nVerificando ${pdfs.length} objetos en R2 (${r2Base})...`);
			for (const pdf of pdfs) {
				const key = pdf.r2Key.replace(/^\/+/, '');
				const r2Url = `${r2Base}/${key}`;
				const res = await checkUrlLive(r2Url);
				if (res.ok) {
					console.log(`  ✓ [${res.status} ${res.method}] r2:${pdf.id} -> ${r2Url}`);
				} else {
					console.error(`  ✗ [${res.status} ${res.method}] r2:${pdf.id} -> ${r2Url}${res.error ? ` (${res.error})` : ''}`);
					linkErrors++;
				}
			}
		}
	}

	if (linkErrors > 0) {
		console.error(`\nFallaron ${linkErrors} enlace(s) externos.`);
		process.exit(1);
	}
	console.log('\n✓ Todos los enlaces verificados en vivo respondieron HTTP 200/206.');
}
