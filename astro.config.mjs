import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tomefilmes.com.br',
  output: 'static',
  build: {
    format: 'directory'
  },
  trailingSlash: 'always'
});
