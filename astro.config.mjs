// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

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
			customCss: ['./src/styles/print.css'],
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
