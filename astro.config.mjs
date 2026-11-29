import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://sudera.pt',
  base: '/',
  trailingSlash: 'ignore',
  vite: { plugins: [tailwindcss()] },
});
