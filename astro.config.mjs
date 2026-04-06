// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Lucky Crowd',
			description: 'Documentation for the Lucky Crowd platform — community-driven lucky draws and crowd events.',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/joshas2625-sys/lucky-crowd' }],
			sidebar: [
				{
					label: 'Guides',
					items: [
						{ label: 'Getting Started', slug: 'guides/example' },
					],
				},
				{
					label: 'Reference',
					autogenerate: { directory: 'reference' },
				},
			],
		}),
	],
});
