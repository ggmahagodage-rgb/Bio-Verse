import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';

const copyFlatPwaAssets = () => ({
  name: 'copy-flat-pwa-assets',
  apply: 'build',
  closeBundle() {
    for (const file of ['sw.js', 'manifest.webmanifest', 'favicon.svg']) {
      copyFileSync(resolve(process.cwd(), file), resolve(process.cwd(), 'dist', file));
    }
  }
});

export default defineConfig({
  plugins: [react(), copyFlatPwaAssets()],
  base: process.env.VITE_BASE_PATH || './',
  publicDir: false
});
