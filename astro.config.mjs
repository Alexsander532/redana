import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://redana.vercel.app',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
