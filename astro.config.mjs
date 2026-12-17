import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Özel alan adı (ör. https://acikbilim.org) alındığında sadece SITE_URL ve PUBLIC_BASE değiştirilir.
const site = process.env.SITE_URL || process.env.SITE || 'https://methehan.github.io';
const base = process.env.PUBLIC_BASE ?? process.env.BASE ?? '/acik-bilim';

export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [sitemap()],
});
