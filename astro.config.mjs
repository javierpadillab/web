// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://padillabernaldez.com',
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap()],
});
