import { defineConfig } from 'astro/config';

// GitHub Pages z wlasna domena serwuje strone projektu z roota domeny.
export default defineConfig({
	site: 'https://assets.camuflai.com',
	base: '/',
});
