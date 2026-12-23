import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/site.ts';

export default defineConfig({
  site: site.url,
  integrations: [sitemap()],
  markdown: { shikiConfig: { theme: 'github-light' } },
});
