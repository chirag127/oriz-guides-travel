// base must stay equal to BASE_PATH in src/lib/site.ts, assets.base_path in wrangler.jsonc and /blog/travel/ in public/_headers.
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://oriz.in',
  base: '/blog/travel',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: { '~': new URL('./src', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1') },
    },
  },
});
