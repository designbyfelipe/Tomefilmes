import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://designbyfelipe.github.io',
  base: '/Tomefilmes',
  output: 'static',
  build: {
    format: 'directory'
  },
  trailingSlash: 'always'
});
