// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://slashome.me',
  i18n: {
    locales: ['fr', 'en', 'es'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
