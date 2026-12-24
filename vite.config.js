import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from https://<user>.github.io/Portfolio-demo/, so every URL starts with /Portfolio-demo/.
// With a custom domain (or a repo named <user>.github.io), change BASE to '/'.
const BASE = '/Portfolio-demo/';

// GitHub Pages has no server-side routing: it answers unknown paths such as /works/darc-dmp with 404.html.
// Making 404.html a copy of index.html lets the app load there and show the right page.
const spaFallback = {
  name: 'spa-404-fallback',
  closeBundle() { copyFileSync(resolve('dist/index.html'), resolve('dist/404.html')); }
};

export default defineConfig({
  base: BASE,
  plugins: [react(), spaFallback]
});
