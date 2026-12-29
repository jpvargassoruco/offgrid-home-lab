// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const responsiveTablesScript = `
(function () {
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
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enhanceTables);
  } else {
    enhanceTables();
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
					content: responsiveTablesScript,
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
					],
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
