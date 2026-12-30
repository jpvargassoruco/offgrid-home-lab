#!/usr/bin/env node
/**
 * Off-Grid Home Lab — Cloudflare R2 / S3 PDF Library Sync Script
 * Zero external npm dependencies (Node 20+/24 ESM).
 *
 * Downloads & verifies (%PDF- magic header + SHA-256) all PDFs from
 * src/data/pdf-library.json into .cache/pdf-library/pdfs/ (never committed to Git),
 * writes .cache/pdf-library/manifest-with-sha256.json and SHA256SUMS.txt, and either:
 *   - Uploads via `rclone` or `aws s3 sync` when `--upload` is passed, OR
 *   - Prints the exact ready-to-run `rclone` and `aws s3 sync` commands for Cloudflare R2.
 *
 * Usage:
 *   node scripts/sync-pdfs-r2.mjs [--pack all|core] [--cache-dir .cache/pdf-library] [--upload] [--dry-run]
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

function printHelp() {
	console.log(`Off-Grid Home Lab — Sincronizador de Biblioteca PDF para Cloudflare R2 / S3

Uso:
  node scripts/sync-pdfs-r2.mjs [opciones]

Opciones:
  --pack all|core       Paquete a descargar (por defecto: all = 16 PDFs · 184,62 MB)
  --cache-dir <ruta>    Carpeta local de caché (por defecto: .cache/pdf-library)
  --upload              Sube los PDFs verificados a Cloudflare R2 usando rclone o aws s3 sync
  --dry-run             Valida el manifiesto y muestra el plan sin descargar ni subir
  --help, -h            Muestra esta ayuda

Variables de entorno para --upload:
  R2_BUCKET             Nombre del bucket Cloudflare R2 (ej. offgrid-home-lab-pdfs)
  R2_ENDPOINT           Endpoint S3 de R2 (ej. https://<ACCOUNT_ID>.r2.cloudflarestorage.com)
  RCLONE_REMOTE         (Opcional) Nombre de remote rclone ya configurado (ej. r2)
`);
}

function parseCliArgs() {
	const { values } = parseArgs({
		options: {
			pack: { type: 'string', default: 'all' },
			'cache-dir': { type: 'string', default: '.cache/pdf-library' },
			upload: { type: 'boolean', default: false },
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

	return {
		pack: values.pack,
		cacheDir: path.resolve(ROOT_DIR, values['cache-dir']),
		upload: values.upload,
		dryRun: values['dry-run'],
	};
}

function commandExists(bin) {
	const res = spawnSync('which', [bin], { stdio: 'ignore' });
	return res.status === 0;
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

async function downloadPdf(url, destPath, timeoutMs = 150000) {
	const partPath = `${destPath}.part`;
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), timeoutMs);

	try {
		const res = await fetch(url, {
			redirect: 'follow',
			signal: controller.signal,
			headers: {
				'User-Agent': 'Mozilla/5.0 (compatible; offgrid-home-lab-r2-sync/1.0)',
			},
		});
		if (!res.ok || !res.body) {
			throw new Error(`HTTP ${res.status} ${res.statusText}`);
		}
		await fsp.mkdir(path.dirname(destPath), { recursive: true });
		await pipeline(Readable.fromWeb(res.body), fs.createWriteStream(partPath));
		if (!(await isValidPdfFile(partPath))) {
			await fsp.rm(partPath, { force: true });
			throw new Error('Archivo descargado no contiene cabecera binaria %PDF-');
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

function printUploadInstructions(cacheDir) {
	const bucket = process.env.R2_BUCKET || 'offgrid-home-lab-pdfs';
	const endpoint =
		process.env.R2_ENDPOINT || 'https://9ca8f0d4f7db9ebbfaac042f6d3c41ec.r2.cloudflarestorage.com';
	const publicUrl =
		process.env.PUBLIC_PDF_BASE_URL || 'https://pub-35c13a4d811044788c523691d76c116f.r2.dev';
	const pdfsDir = path.relative(ROOT_DIR, path.join(cacheDir, 'pdfs')) || path.join(cacheDir, 'pdfs');

	console.log('\n--- Comandos listos para subir a Cloudflare R2 ($0 egreso) ---');
	console.log('\nOpción 1 — Con AWS CLI v2 (API compatible S3 — crear R2 API Token con permiso Object Read & Write):');
	console.log(`  AWS_ACCESS_KEY_ID="<R2_ACCESS_KEY_ID>" AWS_SECRET_ACCESS_KEY="<R2_SECRET_ACCESS_KEY>" AWS_DEFAULT_REGION="auto" \\`);
	console.log(`  aws s3 sync "${pdfsDir}" "s3://${bucket}/pdfs" \\`);
	console.log(`    --endpoint-url "${endpoint}" \\`);
	console.log('    --content-type "application/pdf" \\');
	console.log('    --cache-control "public, max-age=31536000, immutable"');

	console.log('\nOpción 2 — Con rclone (remote "r2" configurado como Cloudflare R2):');
	console.log(`  rclone sync "${pdfsDir}" "r2:${bucket}/pdfs" --progress --transfers 4`);

	console.log('\nOpción 3 — Activar en GitHub Pages / Astro (una vez subidos los 16 PDFs):');
	console.log(`  En GitHub → Settings → Secrets and variables → Actions → Variables → crear:`);
	console.log(`  PUBLIC_PDF_BASE_URL = ${publicUrl}`);
	console.log(`  (O en local: PUBLIC_PDF_BASE_URL="${publicUrl}" npm run build)`);
}

function runUpload(cacheDir) {
	const bucket = (process.env.R2_BUCKET || '').trim();
	const endpoint = (process.env.R2_ENDPOINT || '').trim();
	const rcloneRemote = (process.env.RCLONE_REMOTE || 'r2').trim();
	const pdfsDir = path.join(cacheDir, 'pdfs');

	if (!bucket) {
		throw new Error('Falta variable de entorno R2_BUCKET para --upload (ej. R2_BUCKET="offgrid-home-lab-pdfs").');
	}

	const hasRclone = commandExists('rclone');
	const hasAws = commandExists('aws');

	if (hasRclone && (!endpoint || process.env.RCLONE_REMOTE)) {
		console.log(`\nSubiendo con rclone hacia ${rcloneRemote}:${bucket}/pdfs ...`);
		const res = spawnSync('rclone', ['sync', pdfsDir, `${rcloneRemote}:${bucket}/pdfs`, '--progress', '--transfers', '4'], {
			stdio: 'inherit',
		});
		if (res.status !== 0) {
			throw new Error(`rclone sync falló con código ${res.status}`);
		}
		return;
	}

	if (hasAws) {
		if (!endpoint) {
			throw new Error('Falta R2_ENDPOINT para aws s3 sync (ej. https://<ACCOUNT_ID>.r2.cloudflarestorage.com).');
		}
		console.log(`\nSubiendo con aws s3 sync hacia s3://${bucket}/pdfs (${endpoint}) ...`);
		const res = spawnSync(
			'aws',
			[
				's3',
				'sync',
				pdfsDir,
				`s3://${bucket}/pdfs`,
				'--endpoint-url',
				endpoint,
				'--content-type',
				'application/pdf',
				'--cache-control',
				'public, max-age=31536000, immutable',
			],
			{ stdio: 'inherit' }
		);
		if (res.status !== 0) {
			throw new Error(`aws s3 sync falló con código ${res.status}`);
		}
		return;
	}

	if (hasRclone) {
		console.log(`\nSubiendo con rclone hacia ${rcloneRemote}:${bucket}/pdfs ...`);
		const res = spawnSync('rclone', ['sync', pdfsDir, `${rcloneRemote}:${bucket}/pdfs`, '--progress', '--transfers', '4'], {
			stdio: 'inherit',
		});
		if (res.status !== 0) {
			throw new Error(`rclone sync falló con código ${res.status}`);
		}
		return;
	}

	throw new Error(
		'No se encontró ni "rclone" ni "aws" CLI en PATH. Instala uno de ellos o ejecuta los comandos impresos sin --upload.'
	);
}

async function main() {
	const opts = parseCliArgs();
	const entries = JSON.parse(await fsp.readFile(MANIFEST_PATH, 'utf8'));
	if (!Array.isArray(entries) || entries.length === 0) {
		throw new Error('src/data/pdf-library.json está vacío o inválido.');
	}

	const selected = opts.pack === 'core' ? entries.filter((e) => e.tier === 'core') : entries;
	const pdfsDir = path.join(opts.cacheDir, 'pdfs');
	const expectedMB = selected.reduce((sum, e) => sum + e.sizeMB, 0);

	console.log('===================================================================');
	console.log(' Off-Grid Home Lab — R2 / S3 PDF Library Sync');
	console.log('===================================================================');
	console.log(`Manifiesto : ${MANIFEST_PATH} (${selected.length} PDFs · ${expectedMB.toFixed(2)} MB)`);
	console.log(`Caché local: ${pdfsDir}`);
	console.log(`Modo subida: ${opts.upload ? 'ACTIVO (--upload)' : 'Solo caché local + imprimir comandos R2'}`);

	if (opts.dryRun) {
		let cachedCount = 0;
		for (const item of selected) {
			const destPath = path.join(pdfsDir, item.filename);
			const ok = await isValidPdfFile(destPath);
			if (ok) cachedCount++;
			console.log(
				`  [${ok ? 'CACHED' : 'FETCH '}] ${item.r2Key} (${item.sizeMB.toFixed(2)} MB · ${item.language.toUpperCase()}) <- ${item.mirrorUrl}`
			);
		}
		console.log(`\n[DRY-RUN] En caché válidos: ${cachedCount}/${selected.length}.`);
		printUploadInstructions(opts.cacheDir);
		return;
	}

	await fsp.mkdir(pdfsDir, { recursive: true });
	const enriched = [];
	const shaLines = [];
	let totalBytes = 0;

	for (const [idx, item] of selected.entries()) {
		const destPath = path.join(pdfsDir, item.filename);
		let actualBytes;

		if (await isValidPdfFile(destPath)) {
			const st = await fsp.stat(destPath);
			actualBytes = st.size;
			console.log(
				`  [${idx + 1}/${selected.length}] OK en caché: ${item.filename} (${(actualBytes / (1024 * 1024)).toFixed(2)} MB)`
			);
		} else {
			process.stdout.write(`  [${idx + 1}/${selected.length}] Descargando ${item.filename}... `);
			let lastErr = null;
			for (let attempt = 1; attempt <= 2; attempt++) {
				try {
					actualBytes = await downloadPdf(item.mirrorUrl, destPath);
					lastErr = null;
					break;
				} catch (err) {
					lastErr = err;
				}
			}
			if (lastErr) {
				throw new Error(`Falló descarga de ${item.filename} (${item.mirrorUrl}): ${lastErr.message}`);
			}
			console.log(`OK (${(actualBytes / (1024 * 1024)).toFixed(2)} MB)`);
		}

		const sha256 = await computeSha256(destPath);
		shaLines.push(`${sha256}  ${item.r2Key}`);
		totalBytes += actualBytes;

		enriched.push({
			...item,
			actualBytes,
			actualSizeMB: Number((actualBytes / (1024 * 1024)).toFixed(2)),
			sha256,
		});
	}

	const generatedAt = new Date().toISOString();
	await fsp.writeFile(
		path.join(opts.cacheDir, 'manifest-with-sha256.json'),
		`${JSON.stringify({ generatedAt, count: enriched.length, totalBytes, items: enriched }, null, 2)}\n`,
		'utf8'
	);
	await fsp.writeFile(path.join(opts.cacheDir, 'SHA256SUMS.txt'), `${shaLines.join('\n')}\n`, 'utf8');
	if (fs.existsSync(ATTRIBUTION_PATH)) {
		await fsp.copyFile(ATTRIBUTION_PATH, path.join(opts.cacheDir, 'ATTRIBUTION_AND_LICENSES.md'));
	}

	console.log(`\nVerificados ${enriched.length} PDFs (${(totalBytes / (1024 * 1024)).toFixed(2)} MB).`);
	console.log(`Manifiesto con SHA-256: ${path.join(opts.cacheDir, 'manifest-with-sha256.json')}`);

	if (opts.upload) {
		runUpload(opts.cacheDir);
		console.log('\nSincronización con Cloudflare R2 completada.');
	} else {
		printUploadInstructions(opts.cacheDir);
	}
}

main().catch((err) => {
	console.error(`\n[ERROR] ${err.message}`);
	process.exit(1);
});
