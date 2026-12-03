// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://davidschraedel.github.io',
  base: '/tie-gallery',
  vite: {
    // @ts-expect-error Vite 6/7 Plugin type mismatch between astro and @tailwindcss/vite
    plugins: [tailwindcss()],
  },
});
