// @ts-check
import { defineConfig } from 'astro/config';

// SITE y BASE los define el flujo de GitHub Pages; en local no hacen falta.
export default defineConfig({
  site: process.env.SITE || 'https://example.com',
  base: process.env.BASE || '/',
});
