import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://almide.github.io',
  trailingSlash: 'always',
  publicDir: './src/static',
  devToolbar: { enabled: false },
});
