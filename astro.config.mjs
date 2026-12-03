// @ts-check
import process from 'node:process';
import { defineConfig } from 'astro/config';

// El sitio principal está en Cloudflare Workers, en el dominio roberth.inscode.pe (raíz).
// Para GitHub Pages el workflow define SITE_URL y BASE_PATH (/PortfolioRepo).
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://roberth.inscode.pe',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
  i18n: {
    locales: ['es', 'en', 'pt'],
    defaultLocale: 'es',
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
