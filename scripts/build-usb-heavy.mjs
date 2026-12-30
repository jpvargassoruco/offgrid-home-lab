#!/usr/bin/env node
/**
 * Off-Grid Home Lab — USB Heavy Offline Pack Builder
 * Zero external npm dependencies (Node 20+/24 ESM).
 *
 * Downloads & packages:
 *   - Block A: Kiwix .zim encyclopedias (dynamic resolution from download.kiwix.org)
 *   - Block B: Essential open-source Android APKs (F-Droid, Kiwix, Meshtastic, Organic Maps, Briar)
 *   - Block C: Shallow snapshots (.tar.gz without .git) of open-source Git repos in compendium.json
 *   - Integrity & Offline UI: SHA256SUMS_HEAVY.txt, manifest-heavy.json, ABRIR_PACK_HEAVY.html
 *
 * Usage:
 *   node scripts/build-usb-heavy.mjs [options]
 */

import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const COMPENDIUM_PATH = path.join(ROOT_DIR, 'src', 'data', 'compendium.json');

const USER_AGENT = 'Mozilla/5.0 (compatible; offgrid-home-lab-usb-heavy/1.0)';
const APPROPEDIA_MAXI_LIMIT_BYTES = 3.5 * 1024 * 1024 * 1024; // 3.5 GiB
const MIN_APK_BYTES = 1024 * 1024; // 1 MiB
const MIN_ZIM_BYTES = 1024 * 1024; // 1 MiB

const KIWIX_SPECS = [
	{
		id: 'wikimed-es',
		title: 'Wikipedia Medicina en Español (WikiMed ES)',
		description: 'Enciclopedia médica completa en español con imágenes (diagnóstico, primeros auxilios, farmacología, enfermedades tropicales).',
		pack: 'standard',
		indexes: ['https://download.kiwix.org/zim/wikipedia/'],
		patterns: [/^wikipedia_es_medicine_maxi_(\d{4}-\d{2})\.zim$/],
	},
	{
		id: 'medlineplus-es',
		title: 'MedlinePlus NIH en Español',
		description: 'Enciclopedia médica oficial de los Institutos Nacionales de Salud (NIH) en español: síntomas, tratamientos y cuidados.',
		pack: 'standard',
		indexes: [
			'https://download.kiwix.org/zim/zimit/',
			'https://download.kiwix.org/zim/other/',
		],
		patterns: [
			/^medlineplus(?:\.gov)?_es_all_(\d{4}-\d{2})\.zim$/,
			/^medlineplus(?:\.gov)?_es_[a-z0-9_]*?(\d{4}-\d{2})\.zim$/,
		],
	},
	{
		id: 'appropedia-en',
		title: 'Appropedia (Tecnología Apropiada y Resiliencia DIY)',
		description: 'Wiki abierta de tecnologías apropiadas: cocinas solares, estufas cohete, biogás, agua, agricultura y energía off-grid.',
		pack: 'standard',
		indexes: ['https://download.kiwix.org/zim/other/'],
		patterns: [/^appropedia_en_all_maxi_(\d{4}-\d{2})\.zim$/],
		fallbackPatterns: [/^appropedia_en_all_nopic_(\d{4}-\d{2})\.zim$/],
		maxPrimaryBytes: APPROPEDIA_MAXI_LIMIT_BYTES,
	},
	{
		id: 'wikimed-en',
		title: 'Wikipedia Medicine in English (WikiMed EN)',
		description: 'Full English medical encyclopedia with images (comprehensive clinical reference).',
		pack: 'full',
		indexes: ['https://download.kiwix.org/zim/wikipedia/'],
		patterns: [/^wikipedia_en_medicine_maxi_(\d{4}-\d{2})\.zim$/],
	},
	{
		id: 'ifixit-es',
		title: 'iFixit en Español (Manuales de Reparación)',
		description: 'Guías paso a paso ilustradas para reparar electrónica, herramientas, electrodomésticos y equipos sin depender de talleres.',
		pack: 'full',
		indexes: ['https://download.kiwix.org/zim/ifixit/'],
		patterns: [/^ifixit_es_all_(\d{4}-\d{2})\.zim$/],
	},
];

const GIT_HOSTS = new Set([
	'github.com',
	'gitlab.com',
	'codeberg.org',
	'code.briarproject.org',
]);

function printHelp() {
	console.log(`Off-Grid Home Lab — Generador USB Heavy Offline (Kiwix + APKs + Repos Git)

Uso:
  node scripts/build-usb-heavy.mjs [opciones]

Opciones:
  --pack standard|full  Paquete Kiwix: "standard" (~2.5–3.5 GB) o "full" (+WikiMed EN e iFixit ES)
  --out <dir>           Carpeta destino del pendrive (default: ./flashdrive-dist)
  --cache <dir>         Carpeta de caché local reutilizable (default: ./.cache/usb-heavy)
  --dry-run             Resuelve URLs/tamaños y muestra el plan sin descargar ni escribir
  --skip-kiwix          Omite el Bloque A (enciclopedias Kiwix .zim)
  --skip-apks           Omite el Bloque B (APKs Android)
  --skip-git            Omite el Bloque C (repositorios Git open-source)
  --help, -h            Muestra esta ayuda

Ejemplos:
  node scripts/build-usb-heavy.mjs --dry-run
  node scripts/build-usb-heavy.mjs --pack standard --out flashdrive-dist
  node scripts/build-usb-heavy.mjs --pack full --out /media/usuario/USB_OFFGRID
`);
}

function parseCliArgs() {
	const { values } = parseArgs({
		options: {
			pack: { type: 'string', default: 'standard' },
			out: { type: 'string', default: './flashdrive-dist' },
			cache: { type: 'string', default: './.cache/usb-heavy' },
			'dry-run': { type: 'boolean', default: false },
			'skip-kiwix': { type: 'boolean', default: false },
			'skip-apks': { type: 'boolean', default: false },
			'skip-git': { type: 'boolean', default: false },
			help: { type: 'boolean', short: 'h', default: false },
		},
		strict: true,
		allowPositionals: false,
	});

	if (values.help) {
		printHelp();
		process.exit(0);
	}

	if (values.pack !== 'standard' && values.pack !== 'full') {
		console.error(`Error: --pack debe ser "standard" o "full" (recibido: "${values.pack}").`);
		process.exit(1);
	}

	return {
		pack: values.pack,
		outDir: path.resolve(process.cwd(), values.out),
		cacheDir: path.resolve(process.cwd(), values.cache),
		dryRun: values['dry-run'],
		skipKiwix: values['skip-kiwix'],
		skipApks: values['skip-apks'],
		skipGit: values['skip-git'],
	};
}

function formatBytes(bytes) {
	if (!Number.isFinite(bytes) || bytes < 0) return 'N/D';
	if (bytes >= 1024 ** 3) return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
	if (bytes >= 1024 ** 2) return `${(bytes / 1024 ** 2).toFixed(2)} MB`;
	if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
	return `${bytes} B`;
}

function parseHumanSize(str) {
	if (!str) return null;
	const m = String(str).trim().match(/^(\d+(?:\.\d+)?)\s*([KMGTP])?$/i);
	if (!m) return null;
	const val = Number.parseFloat(m[1]);
	const unit = (m[2] || '').toUpperCase();
	const mult = { '': 1, K: 1024, M: 1024 ** 2, G: 1024 ** 3, T: 1024 ** 4 }[unit] ?? 1;
	return Math.round(val * mult);
}

function escapeHtml(str) {
	return String(str)
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;');
}

async function fetchText(url, timeoutMs = 30000) {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), timeoutMs);
	try {
		const res = await fetch(url, {
			redirect: 'follow',
			signal: controller.signal,
			headers: { 'User-Agent': USER_AGENT },
		});
		if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText} (${url})`);
		return await res.text();
	} finally {
		clearTimeout(timer);
	}
}

async function fetchJson(url, timeoutMs = 30000) {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), timeoutMs);
	try {
		const res = await fetch(url, {
			redirect: 'follow',
			signal: controller.signal,
			headers: {
				'User-Agent': USER_AGENT,
				Accept: 'application/vnd.github+json, application/json',
			},
		});
		if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText} (${url})`);
		return await res.json();
	} finally {
		clearTimeout(timer);
	}
}

async function getRemoteContentLength(url, timeoutMs = 20000) {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), timeoutMs);
	try {
		const res = await fetch(url, {
			method: 'HEAD',
			redirect: 'follow',
			signal: controller.signal,
			headers: { 'User-Agent': USER_AGENT },
		});
		if (!res.ok) return null;
		const cl = res.headers.get('content-length');
		if (!cl) return null;
		const n = Number.parseInt(cl, 10);
		return Number.isFinite(n) && n > 0 ? n : null;
	} catch {
		return null;
	} finally {
		clearTimeout(timer);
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

async function hasMagicBytes(filePath, expectedBytes, minSize) {
	try {
		const st = await fsp.stat(filePath);
		if (st.size < minSize) return false;
		const fh = await fsp.open(filePath, 'r');
		try {
			const buf = Buffer.alloc(expectedBytes.length);
			await fh.read(buf, 0, expectedBytes.length, 0);
			return expectedBytes.every((b, i) => buf[i] === b);
		} finally {
			await fh.close();
		}
	} catch {
		return false;
	}
}

async function isValidZim(filePath) {
	// ZIM magic: 0x5A 0x49 0x4D 0x04 ("ZIM\x04")
	return hasMagicBytes(filePath, [0x5a, 0x49, 0x4d, 0x04], MIN_ZIM_BYTES);
}

async function isValidApk(filePath) {
	// ZIP/APK magic: "PK" (0x50 0x4B) and > 1 MB
	return hasMagicBytes(filePath, [0x50, 0x4b], MIN_APK_BYTES);
}

async function copyOrLinkFile(srcPath, destPath) {
	await fsp.mkdir(path.dirname(destPath), { recursive: true });
	try {
		const [srcStat, destStat] = await Promise.all([fsp.stat(srcPath), fsp.stat(destPath)]);
		if (srcStat.ino === destStat.ino && srcStat.dev === destStat.dev) {
			return; // already hardlinked to the exact same file
		}
		if (srcStat.size === destStat.size && srcStat.mtimeMs <= destStat.mtimeMs) {
			return; // already copied
		}
	} catch {
		// dest does not exist
	}

	await fsp.rm(destPath, { force: true });
	try {
		await fsp.link(srcPath, destPath);
	} catch {
		await fsp.copyFile(srcPath, destPath);
	}
}

async function downloadResumableCurl(url, destPath, expectedBytes = null) {
	await fsp.mkdir(path.dirname(destPath), { recursive: true });

	const remoteSize = expectedBytes || (await getRemoteContentLength(url));
	if (fs.existsSync(destPath) && remoteSize) {
		const st = await fsp.stat(destPath);
		if (st.size === remoteSize) {
			return { bytes: st.size, reusedCache: true };
		}
		if (st.size > remoteSize) {
			await fsp.rm(destPath, { force: true });
		}
	}

	const args = [
		'-fL',
		'-C', '-',
		'--retry', '3',
		'--retry-delay', '3',
		'--connect-timeout', '30',
		'-A', USER_AGENT,
		'-sS',
		'-o', destPath,
		url,
	];

	const res = spawnSync('curl', args, { stdio: ['ignore', 'inherit', 'inherit'] });
	if (res.status !== 0) {
		// Handle edge case where -C - fails with exit 33 on already-complete file or non-resumable server
		if (res.status === 33) {
			await fsp.rm(destPath, { force: true });
			const freshArgs = [
				'-fL',
				'--retry', '3',
				'--retry-delay', '3',
				'--connect-timeout', '30',
				'-A', USER_AGENT,
				'-sS',
				'-o', destPath,
				url,
			];
			const retryRes = spawnSync('curl', freshArgs, { stdio: ['ignore', 'inherit', 'inherit'] });
			if (retryRes.status !== 0) {
				throw new Error(`curl falló (exit ${retryRes.status}) descargando ${url}`);
			}
		} else {
			throw new Error(`curl falló (exit ${res.status}) descargando ${url}`);
		}
	}

	const st = await fsp.stat(destPath);
	return { bytes: st.size, reusedCache: false };
}

// ============================================================================
// BLOQUE A: KIWIX .ZIM
// ============================================================================

const kiwixIndexCache = new Map();

async function getKiwixIndexEntries(indexUrl) {
	if (kiwixIndexCache.has(indexUrl)) return kiwixIndexCache.get(indexUrl);
	const html = await fetchText(indexUrl, 30000);
	const entries = [];
	const lineRegex = /<a href="([^"]+\.zim)">[^<]+<\/a>\s+(\d{4}-\d{2}-\d{2})\s+\d{2}:\d{2}\s+(\S+)/gi;
	let match;
	while ((match = lineRegex.exec(html)) !== null) {
		const filename = match[1];
		const dateStr = match[2];
		const sizeHuman = match[3];
		entries.push({
			filename,
			url: new URL(filename, indexUrl).toString(),
			dateStr,
			sizeHuman,
			estimatedBytes: parseHumanSize(sizeHuman),
		});
	}
	kiwixIndexCache.set(indexUrl, entries);
	return entries;
}

function findLatestMatching(entries, patterns) {
	const matches = [];
	for (const entry of entries) {
		for (let pIdx = 0; pIdx < patterns.length; pIdx++) {
			const m = entry.filename.match(patterns[pIdx]);
			if (m) {
				matches.push({
					...entry,
					versionDate: m[1] || entry.dateStr,
					patternPriority: pIdx,
				});
				break;
			}
		}
	}
	if (matches.length === 0) return null;
	matches.sort((a, b) => {
		if (a.patternPriority !== b.patternPriority) return a.patternPriority - b.patternPriority;
		if (a.versionDate !== b.versionDate) return b.versionDate.localeCompare(a.versionDate);
		return b.filename.localeCompare(a.filename);
	});
	return matches[0];
}

async function resolveKiwixPlan(pack) {
	const specs = KIWIX_SPECS.filter((s) => pack === 'full' || s.pack === 'standard');
	const resolved = [];
	const warnings = [];

	for (const spec of specs) {
		let best = null;
		let fallback = null;

		for (const indexUrl of spec.indexes) {
			try {
				const entries = await getKiwixIndexEntries(indexUrl);
				if (!best) best = findLatestMatching(entries, spec.patterns);
				if (!fallback && spec.fallbackPatterns) {
					fallback = findLatestMatching(entries, spec.fallbackPatterns);
				}
			} catch (err) {
				warnings.push(`Kiwix índice ${indexUrl} falló para ${spec.id}: ${err.message}`);
			}
		}

		let chosen = best;
		if (chosen && spec.maxPrimaryBytes && chosen.estimatedBytes && chosen.estimatedBytes > spec.maxPrimaryBytes && fallback) {
			console.log(
				`  [Kiwix] ${chosen.filename} (${chosen.sizeHuman}) excede límite de ${formatBytes(spec.maxPrimaryBytes)}; usando fallback ${fallback.filename} (${fallback.sizeHuman}).`
			);
			chosen = fallback;
		} else if (!chosen && fallback) {
			chosen = fallback;
		}

		if (!chosen) {
			warnings.push(`No se encontró ningún archivo .zim en download.kiwix.org para "${spec.id}".`);
			continue;
		}

		const exactBytes = (await getRemoteContentLength(chosen.url)) || chosen.estimatedBytes;
		resolved.push({
			...spec,
			filename: chosen.filename,
			url: chosen.url,
			versionDate: chosen.versionDate,
			estimatedBytes: exactBytes,
		});
	}

	return { items: resolved, warnings };
}

// ============================================================================
// BLOQUE B: APKs ANDROID OPEN-SOURCE
// ============================================================================

async function resolveGithubApk(repo, selectorFn) {
	const release = await fetchJson(`https://api.github.com/repos/${repo}/releases/latest`);
	const assets = (release.assets || []).filter((a) => a.name && a.name.toLowerCase().endsWith('.apk'));
	const chosen = selectorFn(assets);
	if (!chosen) return null;
	return {
		filename: chosen.name,
		url: chosen.browser_download_url,
		version: release.tag_name || 'latest',
		estimatedBytes: chosen.size || null,
	};
}

async function resolveFdroidApk(packageName) {
	const data = await fetchJson(`https://f-droid.org/api/v1/packages/${packageName}`);
	const versionCode = data.suggestedVersionCode || data.packages?.[0]?.versionCode;
	if (!versionCode) return null;
	const filename = `${packageName}_${versionCode}.apk`;
	const url = `https://f-droid.org/repo/${filename}`;
	const exactBytes = await getRemoteContentLength(url);
	return {
		filename,
		url,
		version: data.packages?.[0]?.versionName || String(versionCode),
		estimatedBytes: exactBytes,
	};
}

async function resolveApksPlan() {
	const items = [];
	const warnings = [];

	const apkDefinitions = [
		{
			id: 'fdroid',
			name: 'F-Droid',
			description: 'Tienda de aplicaciones 100% software libre (sin cuenta Google ni rastreadores).',
			resolve: async () => ({
				filename: 'F-Droid.apk',
				url: 'https://f-droid.org/F-Droid.apk',
				version: 'official-latest',
				estimatedBytes: await getRemoteContentLength('https://f-droid.org/F-Droid.apk'),
			}),
		},
		{
			id: 'kiwix-android',
			name: 'Kiwix Android',
			description: 'Lector offline de enciclopedias .zim (abre WikiMed, MedlinePlus, Appropedia e iFixit sin internet).',
			resolve: async () =>
				resolveGithubApk('kiwix/kiwix-android', (assets) => {
					return (
						assets.find((a) => /universal/i.test(a.name)) ||
						assets.find((a) => /arm64-v8a/i.test(a.name)) ||
						assets[0]
					);
				}),
		},
		{
			id: 'meshtastic-android',
			name: 'Meshtastic Android',
			description: 'Mensajería cifrada en red malla LoRa off-grid (sin señal celular ni internet).',
			resolve: async () =>
				resolveGithubApk('meshtastic/Meshtastic-Android', (assets) => {
					return (
						assets.find((a) => /(fdroid|foss)/i.test(a.name) && /universal/i.test(a.name)) ||
						assets.find((a) => /(fdroid|foss)/i.test(a.name)) ||
						assets.find((a) => /universal/i.test(a.name)) ||
						assets[0]
					);
				}),
		},
		{
			id: 'organic-maps',
			name: 'Organic Maps',
			description: 'Mapas vectoriales y navegación GPS 100% offline basados en OpenStreetMap.',
			resolve: async () => {
				try {
					const gh = await resolveGithubApk('organicmaps/organicmaps', (assets) => {
						return (
							assets.find((a) => /web|universal|fdroid/i.test(a.name)) ||
							assets[0]
						);
					});
					if (gh) return gh;
				} catch {
					// fall back to F-Droid
				}
				return resolveFdroidApk('app.organicmaps');
			},
		},
		{
			id: 'briar',
			name: 'Briar Messenger',
			description: 'Mensajería P2P cifrada que funciona por Bluetooth, Wi-Fi local y Tor sin servidores centrales.',
			resolve: async () => ({
				filename: 'briar.apk',
				url: 'https://briarproject.org/apk/briar.apk',
				version: 'official-latest',
				estimatedBytes: await getRemoteContentLength('https://briarproject.org/apk/briar.apk'),
			}),
		},
	];

	for (const def of apkDefinitions) {
		try {
			const resolved = await def.resolve();
			if (!resolved) {
				warnings.push(`No se encontró asset .apk para ${def.name}`);
				continue;
			}
			items.push({
				id: def.id,
				name: def.name,
				description: def.description,
				...resolved,
			});
		} catch (err) {
			warnings.push(`Error resolviendo APK ${def.name}: ${err.message}`);
		}
	}

	return { items, warnings };
}

// ============================================================================
// BLOQUE C: REPOSITORIOS GIT OPEN-SOURCE DESDE COMPENDIUM.JSON
// ============================================================================

function normalizeGitRepoUrl(rawUrl) {
	let parsed;
	try {
		parsed = new URL(rawUrl);
	} catch {
		return null;
	}
	const host = parsed.hostname.toLowerCase();
	if (!GIT_HOSTS.has(host)) return null;

	const segments = parsed.pathname.split('/').filter(Boolean);
	if (segments.length < 2) return null;

	const owner = segments[0];
	const repo = segments[1].replace(/\.git$/i, '');
	return {
		host,
		owner,
		repo,
		cloneUrl: `https://${host}/${owner}/${repo}.git`,
		canonicalWebUrl: `https://${host}/${owner}/${repo}`,
	};
}

async function extractCompendiumGitRepos() {
	const raw = await fsp.readFile(COMPENDIUM_PATH, 'utf8');
	const entries = JSON.parse(raw);
	const repos = [];
	const seenCloneUrls = new Set();

	for (const item of entries) {
		if (!item?.url || item.isInternal) continue;
		const norm = normalizeGitRepoUrl(item.url);
		if (!norm) continue;
		if (seenCloneUrls.has(norm.cloneUrl)) continue;
		seenCloneUrls.add(norm.cloneUrl);

		repos.push({
			id: item.id,
			title: item.title,
			organization: item.organization || norm.owner,
			category: item.category || 'resilience',
			originalUrl: item.url,
			cloneUrl: norm.cloneUrl,
			canonicalWebUrl: norm.canonicalWebUrl,
			archiveFilename: `${item.id}.tar.gz`,
		});
	}

	return repos;
}

function runCmd(cmd, args, opts = {}) {
	return spawnSync(cmd, args, {
		encoding: 'utf8',
		env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
		...opts,
	});
}

async function cloneAndArchiveRepo(repo, cacheDir, outReposDir) {
	const clonesRoot = path.join(cacheDir, 'git-clones');
	const archivesRoot = path.join(cacheDir, 'git-archives');
	await fsp.mkdir(clonesRoot, { recursive: true });
	await fsp.mkdir(archivesRoot, { recursive: true });

	const cloneDir = path.join(clonesRoot, repo.id);
	const archiveCachePath = path.join(archivesRoot, repo.archiveFilename);
	const outArchivePath = path.join(outReposDir, repo.archiveFilename);

	let reusedClone = false;
	if (fs.existsSync(path.join(cloneDir, '.git'))) {
		reusedClone = true;
	} else {
		let lastErrMsg = '';
		let cloned = false;
		for (let attempt = 1; attempt <= 2; attempt++) {
			await fsp.rm(cloneDir, { recursive: true, force: true });
			const cloneRes = runCmd('git', [
				'clone',
				'--depth', '1',
				'--single-branch',
				'--no-tags',
				repo.cloneUrl,
				cloneDir,
			]);
			if (cloneRes.status === 0) {
				cloned = true;
				break;
			}
			lastErrMsg = (cloneRes.stderr || cloneRes.stdout || '').trim().split('\n').slice(-2).join(' ');
			if (attempt < 2) {
				console.warn(`      [reintento ${attempt}/2] ${repo.id}: ${lastErrMsg}`);
				await new Promise((r) => setTimeout(r, 3000));
			}
		}
		if (!cloned) {
			await fsp.rm(cloneDir, { recursive: true, force: true });
			throw new Error(`git clone falló: ${lastErrMsg}`);
		}
	}

	const revRes = runCmd('git', ['-C', cloneDir, 'rev-parse', '--short', 'HEAD']);
	const commitHash = revRes.status === 0 ? revRes.stdout.trim() : 'unknown';

	const dateRes = runCmd('git', ['-C', cloneDir, 'log', '-1', '--format=%cs']);
	const commitDate = dateRes.status === 0 ? dateRes.stdout.trim() : '';

	let reusedArchive = false;
	if (reusedClone && fs.existsSync(archiveCachePath) && (await fsp.stat(archiveCachePath)).size > 100) {
		reusedArchive = true;
	} else {
		const tmpArchive = `${archiveCachePath}.tmp`;
		await fsp.rm(tmpArchive, { force: true });
		const tarRes = runCmd('tar', [
			'--exclude=.git',
			'-czf',
			tmpArchive,
			'-C',
			clonesRoot,
			repo.id,
		]);
		if (tarRes.status !== 0) {
			await fsp.rm(tmpArchive, { force: true });
			throw new Error(`tar falló: ${(tarRes.stderr || '').trim()}`);
		}
		await fsp.rename(tmpArchive, archiveCachePath);
	}

	await copyOrLinkFile(archiveCachePath, outArchivePath);
	const st = await fsp.stat(outArchivePath);

	return {
		...repo,
		commitHash,
		commitDate,
		capturedAt: new Date().toISOString().slice(0, 10),
		sizeBytes: st.size,
		sizeMB: Number((st.size / (1024 * 1024)).toFixed(2)),
		relativePath: path.posix.join('repos-git', repo.archiveFilename),
		reusedClone,
		reusedArchive,
	};
}

function generateReposIndexMd(gitResults, generatedAt) {
	const totalBytes = gitResults.reduce((s, r) => s + r.sizeBytes, 0);
	const lines = [
		'# Índice de Repositorios Git Open-Source (Respaldo Offline)',
		'',
		`- **Generado:** ${generatedAt}`,
		`- **Total de repositorios capturados:** ${gitResults.length}`,
		`- **Tamaño total comprimido:** ${formatBytes(totalBytes)}`,
		`- **Formato:** \`.tar.gz\` sin carpeta \`.git\` (código fuente listo para extraer en Linux, macOS, Windows o Android).`,
		'',
		'## Cómo extraer un repositorio sin internet',
		'',
		'```bash',
		'tar -xzf <archivo>.tar.gz',
		'```',
		'',
		'## Inventario completo',
		'',
		'| ID | Título | URL Original | Archivo `.tar.gz` | Commit | Tamaño | Fecha de captura |',
		'|---|---|---|---|---|---:|---|',
	];

	for (const r of gitResults) {
		const safeTitle = r.title.replaceAll('|', '\\|');
		lines.push(
			`| \`${r.id}\` | ${safeTitle} | ${r.originalUrl} | [\`${r.archiveFilename}\`](./${r.archiveFilename}) | \`${r.commitHash}\` | ${formatBytes(r.sizeBytes)} | ${r.capturedAt} |`
		);
	}

	lines.push('');
	return lines.join('\n');
}

// ============================================================================
// GENERACIÓN DE ABRIR_PACK_HEAVY.html
// ============================================================================

function generateHeavyHtml({ pack, generatedAt, kiwixItems, apkItems, gitItems, warnings, totalBytes }) {
	const kiwixCards = kiwixItems.length
		? kiwixItems
				.map(
					(k) => `
      <article class="card">
        <div class="badges">
          <span class="badge accent">Kiwix .ZIM</span>
          <span class="badge">${escapeHtml(k.versionDate)}</span>
          <span class="badge">${formatBytes(k.sizeBytes)}</span>
        </div>
        <h3>${escapeHtml(k.title)}</h3>
        <p class="summary">${escapeHtml(k.description)}</p>
        <p class="hash"><code>${escapeHtml(k.filename)}</code><br/><code>SHA-256: ${k.sha256.slice(0, 16)}…</code></p>
        <a class="btn" href="${escapeHtml(k.relativePath)}" download>Descargar / Abrir .ZIM local</a>
      </article>`
				)
				.join('\n')
		: '<p class="muted">No se incluyeron archivos .zim en esta ejecución.</p>';

	const apkCards = apkItems.length
		? apkItems
				.map(
					(a) => `
      <article class="card">
        <div class="badges">
          <span class="badge green">Android APK</span>
          <span class="badge">${escapeHtml(a.version)}</span>
          <span class="badge">${formatBytes(a.sizeBytes)}</span>
        </div>
        <h3>${escapeHtml(a.name)}</h3>
        <p class="summary">${escapeHtml(a.description)}</p>
        <p class="hash"><code>${escapeHtml(a.filename)}</code><br/><code>SHA-256: ${a.sha256.slice(0, 16)}…</code></p>
        <a class="btn" href="${escapeHtml(a.relativePath)}" download>Instalar / Descargar APK</a>
      </article>`
				)
				.join('\n')
		: '<p class="muted">No se incluyeron APKs en esta ejecución.</p>';

	const gitRows = gitItems.length
		? gitItems
				.map(
					(g) => `
        <tr>
          <td><strong>${escapeHtml(g.title)}</strong><br/><span class="muted"><code>${escapeHtml(g.id)}</code> · commit <code>${escapeHtml(g.commitHash)}</code></span></td>
          <td><code>${formatBytes(g.sizeBytes)}</code></td>
          <td>${escapeHtml(g.capturedAt)}</td>
          <td><a class="btn-sm" href="${escapeHtml(g.relativePath)}" download>Descargar .tar.gz</a></td>
        </tr>`
				)
				.join('\n')
		: '<tr><td colspan="4" class="muted">No se incluyeron repositorios Git en esta ejecución.</td></tr>';

	const warningsHtml =
		warnings.length > 0
			? `<section class="banner warn">
        <strong>Advertencias durante la generación (${warnings.length}):</strong>
        <ul>${warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul>
      </section>`
			: '';

	return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Off-Grid Home Lab — Pack Heavy Offline (Kiwix + APKs + Git)</title>
  <style>
    :root {
      color-scheme: light dark;
      --bg: #f8fafc;
      --card: #ffffff;
      --text: #0f172a;
      --muted: #475569;
      --border: #cbd5e1;
      --accent: #0f766e;
      --green: #15803d;
      --warn: #b45309;
    }
    @media (prefers-color-scheme: dark) {
      :root {
        --bg: #0f172a;
        --card: #1e293b;
        --text: #f1f5f9;
        --muted: #94a3b8;
        --border: #334155;
        --accent: #14b8a6;
        --green: #4ade80;
        --warn: #fbbf24;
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
    .nav-back {
      display: inline-block;
      margin-bottom: 0.75rem;
      color: var(--accent);
      font-weight: 600;
      text-decoration: none;
    }
    .nav-back:hover { text-decoration: underline; }
    .banner {
      background: var(--card);
      border: 1px solid var(--border);
      border-left: 4px solid var(--accent);
      border-radius: 0.65rem;
      padding: 1rem 1.15rem;
      margin-bottom: 1.5rem;
    }
    .banner.warn { border-left-color: var(--warn); }
    .banner code, .hash code, td code {
      background: rgba(127,127,127,0.16);
      padding: 0.1rem 0.35rem;
      border-radius: 0.25rem;
      font-size: 0.85em;
    }
    section.block { margin-bottom: 2.25rem; }
    section.block h2 {
      border-bottom: 1px solid var(--border);
      padding-bottom: 0.35rem;
      font-size: 1.25rem;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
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
    .summary { margin: 0; font-size: 0.88rem; }
    .hash, .muted { margin: 0; font-size: 0.82rem; color: var(--muted); }
    .badges { display: flex; flex-wrap: wrap; gap: 0.35rem; }
    .badge {
      font-size: 0.72rem;
      font-weight: 700;
      padding: 0.1rem 0.45rem;
      border-radius: 999px;
      border: 1px solid var(--border);
    }
    .badge.accent { color: var(--accent); border-color: var(--accent); }
    .badge.green { color: var(--green); border-color: var(--green); }
    .btn, .btn-sm {
      display: inline-block;
      text-align: center;
      border-radius: 0.45rem;
      background: var(--accent);
      color: #ffffff;
      text-decoration: none;
      font-weight: 600;
    }
    .btn { margin-top: auto; padding: 0.5rem 0.85rem; font-size: 0.88rem; }
    .btn-sm { padding: 0.35rem 0.65rem; font-size: 0.8rem; white-space: nowrap; }
    .btn:hover, .btn-sm:hover { opacity: 0.9; }
    table {
      width: 100%;
      border-collapse: collapse;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 0.65rem;
      overflow: hidden;
      font-size: 0.88rem;
    }
    th, td {
      text-align: left;
      padding: 0.65rem 0.75rem;
      border-bottom: 1px solid var(--border);
      vertical-align: middle;
    }
    th { background: rgba(127,127,127,0.08); }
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
      <a class="nav-back" href="ABRIR_OFFLINE.html">← Volver a ABRIR_OFFLINE.html (PDFs y Sitio Web)</a>
      <h1>Off-Grid Home Lab — Pack Heavy 100% Offline</h1>
      <p class="meta">
        Paquete: <strong>${escapeHtml(pack.toUpperCase())}</strong> ·
        <strong>${kiwixItems.length} enciclopedias .ZIM</strong> ·
        <strong>${apkItems.length} APKs Android</strong> ·
        <strong>${gitItems.length} repositorios Git</strong> ·
        Total: <strong>${formatBytes(totalBytes)}</strong> ·
        Generado: ${escapeHtml(generatedAt)}
      </p>
    </div>
  </header>
  <main class="wrap">
    <section class="banner">
      <strong>Cómo usar este Pack Heavy sin internet:</strong>
      <ol>
        <li><strong>Instalar apps en Android (carpeta <code>apks/</code>):</strong> conecta este pendrive por USB-OTG o copia la carpeta <code>apks/</code> al teléfono. Abre primero <strong>Kiwix Android</strong> (y opcionalmente F-Droid, Meshtastic, Organic Maps y Briar) y permite <em>"Instalar aplicaciones desconocidas"</em> cuando Android lo solicite.</li>
        <li><strong>Abrir enciclopedias médicas y técnicas (carpeta <code>kiwix/</code>):</strong>
          <ul>
            <li><strong>En Android:</strong> abre la app <em>Kiwix</em> → pestaña <em>Biblioteca / Local</em> → selecciona cualquier archivo <code>.zim</code> en <code>kiwix/</code>.</li>
            <li><strong>En PC (Linux/Windows/macOS):</strong> abre los archivos <code>.zim</code> con <em>Kiwix Desktop</em> o ejecuta <code>kiwix-serve --port 8081 kiwix/*.zim</code> para servirlos por Wi-Fi local a toda la familia.</li>
          </ul>
        </li>
        <li><strong>Código fuente open-source (carpeta <code>repos-git/</code>):</strong> cada archivo <code>.tar.gz</code> contiene el código fuente limpio sin historial <code>.git</code>. Extráelo con <code>tar -xzf archivo.tar.gz</code> (Linux/macOS/Windows) o ZArchiver en Android. Consulta <a href="repos-git/INDICE_REPOS_GIT.md">repos-git/INDICE_REPOS_GIT.md</a>.</li>
        <li><strong>Verificación criptográfica:</strong> comprueba todos los archivos con <a href="SHA256SUMS_HEAVY.txt">SHA256SUMS_HEAVY.txt</a> (<code>sha256sum -c SHA256SUMS_HEAVY.txt</code>) o revisa <a href="manifest-heavy.json">manifest-heavy.json</a>.</li>
      </ol>
    </section>

    ${warningsHtml}

    <section class="block">
      <h2>Bloque A — Enciclopedias Kiwix (.ZIM) (${kiwixItems.length})</h2>
      <div class="grid">${kiwixCards}</div>
    </section>

    <section class="block">
      <h2>Bloque B — Aplicaciones Android Open-Source (.APK) (${apkItems.length})</h2>
      <div class="grid">${apkCards}</div>
    </section>

    <section class="block">
      <h2>Bloque C — Respaldo de Repositorios Git Open-Source (${gitItems.length})</h2>
      <p class="muted" style="margin-bottom: 0.75rem;">Índice en texto plano Markdown: <a href="repos-git/INDICE_REPOS_GIT.md">repos-git/INDICE_REPOS_GIT.md</a></p>
      <table>
        <thead>
          <tr>
            <th>Repositorio</th>
            <th>Tamaño</th>
            <th>Captura</th>
            <th>Archivo</th>
          </tr>
        </thead>
        <tbody>
          ${gitRows}
        </tbody>
      </table>
    </section>

    <footer>
      Generado automáticamente por <code>scripts/build-usb-heavy.mjs</code> (Off-Grid Home Lab). Todo el software y contenido de terceros conserva sus licencias open-source originales.
    </footer>
  </main>
</body>
</html>
`;
}

// ============================================================================
// MAIN
// ============================================================================

async function main() {
	const opts = parseCliArgs();
	const allWarnings = [];

	console.log('===================================================================');
	console.log(' Off-Grid Home Lab — USB Heavy Offline Builder');
	console.log('===================================================================');
	console.log(`Paquete Kiwix : ${opts.pack}`);
	console.log(`Destino       : ${opts.outDir}`);
	console.log(`Caché local   : ${opts.cacheDir}`);
	console.log(`Modo          : ${opts.dryRun ? 'DRY-RUN (sin descargas)' : 'EJECUCIÓN COMPLETA'}`);
	console.log(
		`Bloques       : Kiwix=${!opts.skipKiwix} | APKs=${!opts.skipApks} | Git=${!opts.skipGit}`
	);

	// 1. Resolve plans
	let kiwixPlan = [];
	if (!opts.skipKiwix) {
		console.log('\n[Plan A] Resolviendo archivos .zim más recientes en download.kiwix.org...');
		const res = await resolveKiwixPlan(opts.pack);
		kiwixPlan = res.items;
		allWarnings.push(...res.warnings);
		for (const k of kiwixPlan) {
			console.log(`  - ${k.filename} (${formatBytes(k.estimatedBytes)}) -> ${k.url}`);
		}
	}

	let apkPlan = [];
	if (!opts.skipApks) {
		console.log('\n[Plan B] Resolviendo últimos APKs Android open-source...');
		const res = await resolveApksPlan();
		apkPlan = res.items;
		allWarnings.push(...res.warnings);
		for (const a of apkPlan) {
			console.log(`  - ${a.name}: ${a.filename} (${formatBytes(a.estimatedBytes)}) [${a.version}]`);
		}
	}

	let gitPlan = [];
	if (!opts.skipGit) {
		console.log('\n[Plan C] Extrayendo repositorios Git open-source de src/data/compendium.json...');
		gitPlan = await extractCompendiumGitRepos();
		console.log(`  - ${gitPlan.length} repositorios detectados:`);
		for (const g of gitPlan) {
			console.log(`    * ${g.id} -> ${g.cloneUrl}`);
		}
	}

	if (allWarnings.length > 0) {
		console.log('\n[Advertencias en planificación]:');
		for (const w of allWarnings) console.warn(`  ! ${w}`);
	}

	if (opts.dryRun) {
		const estKiwix = kiwixPlan.reduce((s, k) => s + (k.estimatedBytes || 0), 0);
		const estApks = apkPlan.reduce((s, a) => s + (a.estimatedBytes || 0), 0);
		console.log('\n[DRY-RUN] Resumen estimado:');
		console.log(`  - Kiwix (.zim) : ${kiwixPlan.length} archivos (~${formatBytes(estKiwix)})`);
		console.log(`  - Android APKs : ${apkPlan.length} archivos (~${formatBytes(estApks)})`);
		console.log(`  - Repos Git    : ${gitPlan.length} repositorios (.tar.gz sin .git)`);
		console.log('[DRY-RUN] Completado sin escribir ni descargar nada (exit 0).');
		return;
	}

	await fsp.mkdir(opts.cacheDir, { recursive: true });
	await fsp.mkdir(opts.outDir, { recursive: true });

	const kiwixResults = [];
	const apkResults = [];
	const gitResults = [];
	const shaLines = [];

	// 2. Execute Block A: Kiwix
	if (!opts.skipKiwix && kiwixPlan.length > 0) {
		console.log(`\n[Bloque A] Descargando ${kiwixPlan.length} enciclopedias Kiwix (.zim)...`);
		const cacheKiwixDir = path.join(opts.cacheDir, 'kiwix');
		const outKiwixDir = path.join(opts.outDir, 'kiwix');
		await fsp.mkdir(cacheKiwixDir, { recursive: true });
		await fsp.mkdir(outKiwixDir, { recursive: true });

		for (const [idx, k] of kiwixPlan.entries()) {
			const cachePath = path.join(cacheKiwixDir, k.filename);
			const outPath = path.join(outKiwixDir, k.filename);
			const relPath = path.posix.join('kiwix', k.filename);
			const startMs = Date.now();
			console.log(`  [${idx + 1}/${kiwixPlan.length}] ${k.filename} (${formatBytes(k.estimatedBytes)})...`);

			try {
				const dl = await downloadResumableCurl(k.url, cachePath, k.estimatedBytes);
				const valid = await isValidZim(cachePath);
				if (!valid) {
					throw new Error('Cabecera binaria ZIM inválida o archivo corrupto');
				}
				await copyOrLinkFile(cachePath, outPath);
				const sha256 = await computeSha256(outPath);
				shaLines.push(`${sha256}  ${relPath}`);
				const elapsedSec = ((Date.now() - startMs) / 1000).toFixed(1);
				console.log(
					`      OK (${formatBytes(dl.bytes)} · ${dl.reusedCache ? 'desde caché' : `${elapsedSec}s`} · sha256:${sha256.slice(0, 12)})`
				);

				kiwixResults.push({
					id: k.id,
					title: k.title,
					description: k.description,
					filename: k.filename,
					versionDate: k.versionDate,
					sourceUrl: k.url,
					relativePath: relPath,
					sizeBytes: dl.bytes,
					sizeMB: Number((dl.bytes / (1024 * 1024)).toFixed(2)),
					sha256,
				});
			} catch (err) {
				const msg = `Kiwix ${k.filename} falló: ${err.message}`;
				console.warn(`      [WARN] ${msg}`);
				allWarnings.push(msg);
			}
		}
	}

	// 3. Execute Block B: APKs
	if (!opts.skipApks && apkPlan.length > 0) {
		console.log(`\n[Bloque B] Descargando ${apkPlan.length} APKs Android open-source...`);
		const cacheApksDir = path.join(opts.cacheDir, 'apks');
		const outApksDir = path.join(opts.outDir, 'apks');
		await fsp.mkdir(cacheApksDir, { recursive: true });
		await fsp.mkdir(outApksDir, { recursive: true });

		for (const [idx, a] of apkPlan.entries()) {
			const cachePath = path.join(cacheApksDir, a.filename);
			const outPath = path.join(outApksDir, a.filename);
			const relPath = path.posix.join('apks', a.filename);
			const startMs = Date.now();
			console.log(`  [${idx + 1}/${apkPlan.length}] ${a.name} -> ${a.filename}...`);

			try {
				const dl = await downloadResumableCurl(a.url, cachePath, a.estimatedBytes);
				const valid = await isValidApk(cachePath);
				if (!valid) {
					await fsp.rm(cachePath, { force: true });
					throw new Error('APK inválido (no tiene cabecera ZIP "PK" o pesa < 1 MB)');
				}
				await copyOrLinkFile(cachePath, outPath);
				const sha256 = await computeSha256(outPath);
				shaLines.push(`${sha256}  ${relPath}`);
				const elapsedSec = ((Date.now() - startMs) / 1000).toFixed(1);
				console.log(
					`      OK (${formatBytes(dl.bytes)} · ${dl.reusedCache ? 'desde caché' : `${elapsedSec}s`} · sha256:${sha256.slice(0, 12)})`
				);

				apkResults.push({
					id: a.id,
					name: a.name,
					description: a.description,
					version: a.version,
					filename: a.filename,
					sourceUrl: a.url,
					relativePath: relPath,
					sizeBytes: dl.bytes,
					sizeMB: Number((dl.bytes / (1024 * 1024)).toFixed(2)),
					sha256,
				});
			} catch (err) {
				const msg = `APK ${a.name} (${a.filename}) falló: ${err.message}`;
				console.warn(`      [WARN] ${msg}`);
				allWarnings.push(msg);
			}
		}
	}

	// 4. Execute Block C: Git repos
	if (!opts.skipGit && gitPlan.length > 0) {
		console.log(`\n[Bloque C] Clonando y archivando ${gitPlan.length} repositorios Git open-source...`);
		const outReposDir = path.join(opts.outDir, 'repos-git');
		await fsp.mkdir(outReposDir, { recursive: true });

		for (const [idx, repo] of gitPlan.entries()) {
			const startMs = Date.now();
			console.log(`  [${idx + 1}/${gitPlan.length}] ${repo.id} (${repo.cloneUrl})...`);

			try {
				const archived = await cloneAndArchiveRepo(repo, opts.cacheDir, outReposDir);
				const outArchivePath = path.join(outReposDir, repo.archiveFilename);
				const sha256 = await computeSha256(outArchivePath);
				shaLines.push(`${sha256}  ${archived.relativePath}`);
				const elapsedSec = ((Date.now() - startMs) / 1000).toFixed(1);
				console.log(
					`      OK (${formatBytes(archived.sizeBytes)} · commit ${archived.commitHash} · ${archived.reusedArchive ? 'caché' : `${elapsedSec}s`})`
				);

				gitResults.push({
					...archived,
					sha256,
				});
			} catch (err) {
				const msg = `Repo Git ${repo.id} (${repo.cloneUrl}) falló: ${err.message}`;
				console.warn(`      [WARN] ${msg}`);
				allWarnings.push(msg);
			}
		}

		const generatedAtRepos = new Date().toISOString();
		await fsp.writeFile(
			path.join(outReposDir, 'INDICE_REPOS_GIT.md'),
			generateReposIndexMd(gitResults, generatedAtRepos),
			'utf8'
		);
	}

	// 5. Generate SHA256SUMS_HEAVY.txt, manifest-heavy.json, ABRIR_PACK_HEAVY.html
	const generatedAt = new Date().toISOString();
	const kiwixBytes = kiwixResults.reduce((s, x) => s + x.sizeBytes, 0);
	const apkBytes = apkResults.reduce((s, x) => s + x.sizeBytes, 0);
	const gitBytes = gitResults.reduce((s, x) => s + x.sizeBytes, 0);
	const totalBytes = kiwixBytes + apkBytes + gitBytes;

	console.log('\n[Final] Generando SHA256SUMS_HEAVY.txt, manifest-heavy.json y ABRIR_PACK_HEAVY.html...');
	await fsp.writeFile(
		path.join(opts.outDir, 'SHA256SUMS_HEAVY.txt'),
		`${shaLines.join('\n')}\n`,
		'utf8'
	);

	const manifest = {
		generatedAt,
		pack: opts.pack,
		summary: {
			kiwixCount: kiwixResults.length,
			kiwixBytes,
			kiwixMB: Number((kiwixBytes / (1024 * 1024)).toFixed(2)),
			apkCount: apkResults.length,
			apkBytes,
			apkMB: Number((apkBytes / (1024 * 1024)).toFixed(2)),
			gitCount: gitResults.length,
			gitBytes,
			gitMB: Number((gitBytes / (1024 * 1024)).toFixed(2)),
			totalBytes,
			totalMB: Number((totalBytes / (1024 * 1024)).toFixed(2)),
		},
		warnings: allWarnings,
		kiwix: kiwixResults,
		apks: apkResults,
		gitRepos: gitResults,
	};

	await fsp.writeFile(
		path.join(opts.outDir, 'manifest-heavy.json'),
		`${JSON.stringify(manifest, null, 2)}\n`,
		'utf8'
	);

	await fsp.writeFile(
		path.join(opts.outDir, 'ABRIR_PACK_HEAVY.html'),
		generateHeavyHtml({
			pack: opts.pack,
			generatedAt,
			kiwixItems: kiwixResults,
			apkItems: apkResults,
			gitItems: gitResults,
			warnings: allWarnings,
			totalBytes,
		}),
		'utf8'
	);

	console.log('\n===================================================================');
	console.log(` Pack Heavy Offline listo en: ${opts.outDir}`);
	console.log(`   Kiwix (.zim) : ${kiwixResults.length} archivos (${formatBytes(kiwixBytes)})`);
	console.log(`   Android APKs : ${apkResults.length} archivos (${formatBytes(apkBytes)})`);
	console.log(`   Repos Git    : ${gitResults.length} archivos (${formatBytes(gitBytes)})`);
	console.log(`   Total Heavy  : ${formatBytes(totalBytes)}`);
	if (allWarnings.length > 0) {
		console.log(`   Advertencias : ${allWarnings.length}`);
	}
	console.log(`   Abrir offline: ${path.join(opts.outDir, 'ABRIR_PACK_HEAVY.html')}`);
	console.log('===================================================================');
}

main().catch((err) => {
	console.error(`\n[ERROR] ${err.message}`);
	process.exit(1);
});
