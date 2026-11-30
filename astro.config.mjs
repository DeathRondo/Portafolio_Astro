// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL y BASE_PATH se definen al publicar (ver .github/workflows/deploy.yml).
// En local no hace falta tocarlos.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
});
