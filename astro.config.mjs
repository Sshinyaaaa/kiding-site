import { defineConfig } from 'astro/config';

// On GitHub the workflow passes SITE and BASE_PATH from the repository settings.
export default defineConfig({
  site: process.env.SITE || 'https://example.github.io',
  base: process.env.BASE_PATH || '/kiding-site',
  trailingSlash: 'always',
});
