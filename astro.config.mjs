// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const clientEnhancementsScript = `
(function () {
  var LS_LEFT = 'offgrid:hide-left';
  var LS_RIGHT = 'offgrid:hide-right';

  function readFlag(key) {
    try { return localStorage.getItem(key) === '1'; } catch (e) { return false; }
  }
  function saveFlag(key, val) {
    try { localStorage.setItem(key, val ? '1' : '0'); } catch (e) {}
  }
  function isEnglish() {
    return (document.documentElement.lang || '').toLowerCase().startsWith('en');
  }
  function applyLayoutState() {
    var root = document.documentElement;
    var isEn = isEnglish();
    var hideLeft = readFlag(LS_LEFT);
    var hideRight = readFlag(LS_RIGHT);
    if (hideLeft) root.dataset.hideLeft = 'true'; else delete root.dataset.hideLeft;
    if (hideRight) root.dataset.hideRight = 'true'; else delete root.dataset.hideRight;
    var btnLeft = document.getElementById('study-toggle-left');
    var btnRight = document.getElementById('study-toggle-right');
    var btnAll = document.getElementById('study-toggle-all');
    if (btnLeft) {
      btnLeft.setAttribute('aria-pressed', String(hideLeft));
      btnLeft.textContent = isEn
        ? (hideLeft ? '◧ Show menu' : '◧ Hide menu')
        : (hideLeft ? '◧ Mostrar menú' : '◧ Ocultar menú');
    }
    if (btnRight) {
      btnRight.setAttribute('aria-pressed', String(hideRight));
      btnRight.textContent = isEn
        ? (hideRight ? '◨ Show outline' : '◨ Hide outline')
        : (hideRight ? '◨ Mostrar índice' : '◨ Ocultar índice');
    }
    if (btnAll) {
      var both = hideLeft && hideRight;
      btnAll.setAttribute('aria-pressed', String(both));
      btnAll.textContent = isEn
        ? (both ? '⤡ Exit Study Mode' : '⤢ Study Mode')
        : (both ? '⤡ Salir Modo Estudio' : '⤢ Modo Estudio');
    }
  }

  // Aplicar estado guardado antes del primer pintado para evitar parpadeo
  applyLayoutState();

  function enhanceTables() {
    var tables = document.querySelectorAll('.sl-markdown-content table');
    tables.forEach(function (table) {
      if (table.closest('.not-content') || table.dataset.responsiveCards === 'true') return;
      var headers = Array.from(table.querySelectorAll('thead th')).map(function (th) {
        return (th.textContent || '').trim();
      });
      if (!headers.length) return;
      table.querySelectorAll('tbody tr').forEach(function (row) {
        Array.from(row.children).forEach(function (cell, idx) {
          if (cell.tagName === 'TD' && headers[idx]) {
            cell.setAttribute('data-label', headers[idx]);
          }
        });
      });
      table.dataset.responsiveCards = 'true';
    });
  }

  function mountStudyToolbar() {
    if (document.getElementById('study-toolbar')) return;
    var hasSidebar = document.documentElement.hasAttribute('data-has-sidebar');
    var hasToc = document.documentElement.hasAttribute('data-has-toc');
    if (!hasSidebar && !hasToc) return;
    var isEn = isEnglish();

    var bar = document.createElement('div');
    bar.id = 'study-toolbar';
    bar.className = 'study-toolbar print-hide';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', isEn ? 'Study Mode controls' : 'Controles de Modo Estudio');

    if (hasSidebar) {
      var btnLeft = document.createElement('button');
      btnLeft.type = 'button';
      btnLeft.id = 'study-toggle-left';
      btnLeft.className = 'study-btn';
      btnLeft.title = isEn
        ? 'Collapse or show left navigation menu'
        : 'Colapsar o mostrar menú lateral izquierdo';
      btnLeft.addEventListener('click', function () {
        saveFlag(LS_LEFT, !readFlag(LS_LEFT));
        applyLayoutState();
      });
      bar.appendChild(btnLeft);
    }

    if (hasToc) {
      var btnRight = document.createElement('button');
      btnRight.type = 'button';
      btnRight.id = 'study-toggle-right';
      btnRight.className = 'study-btn';
      btnRight.title = isEn
        ? 'Collapse or show right table of contents'
        : 'Colapsar o mostrar índice derecho';
      btnRight.addEventListener('click', function () {
        saveFlag(LS_RIGHT, !readFlag(LS_RIGHT));
        applyLayoutState();
      });
      bar.appendChild(btnRight);
    }

    var btnAll = document.createElement('button');
    btnAll.type = 'button';
    btnAll.id = 'study-toggle-all';
    btnAll.className = 'study-btn';
    btnAll.title = isEn
      ? 'Collapse or restore both sidebars (Alt+S)'
      : 'Colapsar o restaurar ambas columnas laterales (Alt+S)';
    btnAll.addEventListener('click', function () {
      var next = !(readFlag(LS_LEFT) && readFlag(LS_RIGHT));
      saveFlag(LS_LEFT, next);
      saveFlag(LS_RIGHT, next);
      applyLayoutState();
    });
    bar.appendChild(btnAll);

    document.body.appendChild(bar);
    applyLayoutState();

    document.addEventListener('keydown', function (e) {
      if (e.altKey && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        btnAll.click();
      }
    });
  }

  function init() {
    enhanceTables();
    mountStudyToolbar();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
`;

// https://astro.build/config
export default defineConfig({
	site: 'https://jpvargassoruco.github.io',
	base: '/offgrid-home-lab',
	integrations: [
		starlight({
			title: {
				es: 'Off-Grid Home Lab',
				en: 'Off-Grid Home Lab',
			},
			description:
				'Compendio bilingüe, laboratorio de investigación y cursos de energía renovable y autosustentabilidad domiciliaria para el Llano boliviano (2026–2028).',
			customCss: ['./src/styles/custom.css', './src/styles/print.css'],
			head: [
				{
					tag: 'script',
					content: clientEnhancementsScript,
				},
			],
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'Español',
					lang: 'es',
				},
				en: {
					label: 'English',
					lang: 'en',
				},
			},
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/jpvargassoruco/offgrid-home-lab',
				},
			],
			editLink: {
				baseUrl: 'https://github.com/jpvargassoruco/offgrid-home-lab/edit/main/',
			},
			sidebar: [
				{
					label: 'Plan y Metodología',
					translations: { en: 'Plan & Methodology' },
					items: [
						{
							label: 'Hoja de Ruta (2026–2028)',
							translations: { en: 'Roadmap (2026–2028)' },
							slug: 'roadmap',
						},
						{
							label: 'Flujo de Trabajo y Handoffs',
							translations: { en: 'Workflow & Handoffs' },
							slug: 'workflow',
						},
						{
							label: 'Manual Maestro Integrado (v2.1)',
							translations: { en: 'Integrated Master Manual (v2.1)' },
							slug: 'manual-maestro',
						},
						{
							label: 'Guía de Pruebas QA (v2.2)',
							translations: { en: 'QA Testing Guide (v2.2)' },
							slug: 'guia-pruebas-qa',
						},
					],
				},
				{
					label: 'Simulacros Operativos (Fase 6)',
					translations: { en: 'Field Drills (Phase 6)' },
					items: [{ autogenerate: { directory: 'drills' } }],
				},
				{
					label: 'Cursos',
					translations: { en: 'Courses' },
					items: [
						{
							label: 'Curso 01: Cocción sin Gas (Llano)',
							translations: { en: 'Course 01: Gas-Free Cooking (Lowlands)' },
							items: [{ autogenerate: { directory: 'courses/cooking-offgrid' } }],
						},
						{
							label: 'Curso 02: Energía Solar Off-Grid (Llano)',
							translations: { en: 'Course 02: Off-Grid Solar Power (Lowlands)' },
							items: [{ autogenerate: { directory: 'courses/solar-offgrid' } }],
						},
						{
							label: 'Curso 03: Agua Potable 365 Días (Llano)',
							translations: { en: 'Course 03: Year-Round Safe Water (Lowlands)' },
							items: [{ autogenerate: { directory: 'courses/water-offgrid' } }],
						},
						{
							label: 'Curso 04: Alimentos y Conservación (Llano)',
							translations: { en: 'Course 04: Tropical Food & Preservation' },
							items: [{ autogenerate: { directory: 'courses/food-offgrid' } }],
						},
						{
							label: 'Curso 05: Saneamiento e Inocuidad (4–6 h)',
							translations: { en: 'Course 05: Eco-Sanitation & Food Safety (4–6 h)' },
							items: [{ autogenerate: { directory: 'courses/sanitation-offgrid' } }],
						},
						{
							label: 'Curso 06: Vivienda Bioclimática (Llano)',
							translations: { en: 'Course 06: Passive Tropical Shelter' },
							items: [{ autogenerate: { directory: 'courses/shelter-offgrid' } }],
						},
						{
							label: 'Curso 07: Comunicaciones Offline',
							translations: { en: 'Course 07: Off-Grid Comms & Navigation' },
							items: [{ autogenerate: { directory: 'courses/comms-offgrid' } }],
						},
						{
							label: 'Curso 08: Salud y Primeros Auxilios (Llano)',
							translations: { en: 'Course 08: Tropical Health & First Aid' },
							items: [{ autogenerate: { directory: 'courses/health-offgrid' } }],
						},
					],
				},
				{
					label: 'Glosario A–Z (Biblioteca)',
					translations: { en: 'A–Z Glossary (Library)' },
					items: [{ autogenerate: { directory: 'glossary' } }],
				},
				{
					label: 'Compendio (Base de Datos)',
					translations: { en: 'Compendium (Database)' },
					items: [{ autogenerate: { directory: 'compendium' } }],
				},
				{
					label: 'Investigaciones',
					translations: { en: 'Research' },
					items: [{ autogenerate: { directory: 'research' } }],
				},
				{
					label: 'Bitácora de Laboratorio',
					translations: { en: 'Home Lab Log' },
					items: [{ autogenerate: { directory: 'lab' } }],
				},
			],
		}),
	],
});
