import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Variables de compilación (opcionales):
//   SITE_URL  -> URL base, ej: https://tu-dominio.com  (activa canonical, og:image absoluto y sitemap)
//   BASE_PATH -> subcarpeta si se publica en GitHub Pages como proyecto, ej: /paralelo
const site = process.env.SITE_URL || undefined;
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  integrations: site ? [sitemap()] : [],
  compressHTML: true,
  build: { inlineStylesheets: 'auto' },
});
