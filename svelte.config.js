import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		// Fully prerendered: nginx serves build/ directly, no Node process.
		adapter: adapter({ fallback: '404.html' }),
		// Set at build time when hosted under a prefix, e.g. BASE_PATH=/lifecycle
		paths: { base: process.env.BASE_PATH ?? '' }
	}
};

export default config;
