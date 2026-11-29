import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://design.matthiasmatthee.com',
  base: process.env.ATELIER_MOUNT || '/',
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
});
