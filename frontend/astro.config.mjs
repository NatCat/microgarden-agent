import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [react(), tailwind()],
  output: 'static',
  // base: '/microgarden-agent/', // Uncomment for GitHub Pages deployment
  build: {
    assets: '_assets'
  }
});

