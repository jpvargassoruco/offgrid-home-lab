#!/usr/bin/env node
/**
 * Valida el esquema de src/data/compendium.json y opcionalmente verifica
 * que todos los enlaces externos respondan HTTP 200 (--live).
 */
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const dataPath = path.join(rootDir, 'src/data/compendium.json');
const checkLive = process.argv.includes('--live');

const raw = fs.readFileSync(dataPath, 'utf8');
const items = JSON.parse(raw);

if (!Array.isArray(items) || items.length === 0) {
	console.error('ERROR: compendium.json debe ser un array no vacío.');
	process.exit(1);
}

const allowedCategories = new Set(['cooking', 'biogas', 'solar', 'mobility', 'water', 'bolivia', 'resilience']);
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

	if (item.availability === 'online-external' && !item.url.startsWith('https://')) {
		console.error(`${prefix} Un enlace externo debe comenzar con https:// (${item.url})`);
		errors++;
	}
}

if (errors > 0) {
	console.error(`\nFalló la validación de esquema con ${errors} error(es).`);
	process.exit(1);
}

console.log(`✓ Esquema válido: ${items.length} recursos verificados.`);

if (checkLive) {
	console.log('\nVerificando enlaces externos en vivo (HTTP 200)...');
	let linkErrors = 0;
	for (const item of items.filter((i) => !i.isInternal)) {
		try {
			const controller = new AbortController();
			const timeout = setTimeout(() => controller.abort(), 10000);
			const res = await fetch(item.url, {
				redirect: 'follow',
				signal: controller.signal,
				headers: { 'User-Agent': 'Mozilla/5.0 (compatible; OffGridHomeLabLinkChecker/1.0)' },
			});
			clearTimeout(timeout);
			if (res.status >= 200 && res.status < 300) {
				console.log(`  ✓ [${res.status}] ${item.id} -> ${item.url}`);
			} else {
				console.error(`  ✗ [${res.status}] ${item.id} -> ${item.url}`);
				linkErrors++;
			}
		} catch (err) {
			console.error(`  ✗ [ERR] ${item.id} -> ${item.url} (${err.message})`);
			linkErrors++;
		}
	}
	if (linkErrors > 0) {
		console.error(`\nFallaron ${linkErrors} enlace(s) externos.`);
		process.exit(1);
	}
	console.log('\n✓ Todos los enlaces externos respondieron HTTP 200.');
}
