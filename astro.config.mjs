import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// While the site lives at jb0ta.github.io/Sudera it needs base '/Sudera'.
// When sudera.pt is connected: site 'https://sudera.pt', base '/'.
export default defineConfig({
  site: 'https://jb0ta.github.io',
  base: '/Sudera',
  trailingSlash: 'ignore',
  vite: { plugins: [tailwindcss()] },
});
