import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { retiredRoutes } from './src/data/compat-routes.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://rhyxeee.github.io',
  output: 'static',
  // Retired legacy URLs stay reachable as notices but are not listed for search engines.
  integrations: [sitemap({ filter: (page) => !retiredRoutes.includes(new URL(page).pathname) })],
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport'
  }
});
