import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/site.ts';

export default defineConfig({
  // Keep the space when a line breaks next to a link.
  compressHTML: true,
  site: site.url,
  integrations: [sitemap()],
  markdown: { shikiConfig: { theme: 'github-light' } },
});
