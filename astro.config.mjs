// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://marcelodaviladev.vercel.app',
  trailingSlash: 'always',
  // En Vercel la raíz la resuelve vercel.json; esto cubre el desarrollo local.
  redirects: { '/': '/es/' },
});
