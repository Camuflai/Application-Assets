import { defineConfig } from 'astro/config';

// Na GitLab CI adres strony Pages jest dostepny w CI_PAGES_URL,
// dzieki temu base podprojektu (/nazwa-projektu) ustawia sie sam.
const pagesUrl = process.env.CI_PAGES_URL;
let site = 'http://localhost:4321';
let base = '/';
if (pagesUrl) {
  const u = new URL(pagesUrl);
  site = u.origin;
  base = u.pathname;
}

export default defineConfig({ site, base });
