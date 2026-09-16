import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  output: 'static',
  site: 'https://habab.ru',
  base: '/',
  publicDir: './public',
  integrations: [tailwind()],
});
