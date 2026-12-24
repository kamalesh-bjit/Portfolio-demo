import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Where the site lives. On Vercel (which sets VERCEL=1 while building) it is the root of the domain.
// On GitHub Pages it is https://<user>.github.io/Portfolio-demo/, so every URL starts with /Portfolio-demo/.
// With a custom domain on GitHub Pages (or a repo named <user>.github.io), change the second value to '/'.
const BASE = process.env.VERCEL ? '/' : '/Portfolio-demo/';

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
