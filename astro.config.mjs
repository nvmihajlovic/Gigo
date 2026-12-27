import { defineConfig } from 'astro/config';

export default defineConfig({
  site: (process.env.NETLIFY === 'true' && process.env.URL) || 'https://www.restoran-gigo.co.rs',
  build: {
    format: 'file',
  },
  publicDir: './public'
});
