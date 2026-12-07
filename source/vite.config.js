import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Each page is one self-contained file. VIEW picks which page is built:
// 'home' (Start page), one view's key (admin, clinic, coord, bcba, billing, parent, doctor),
// or 'all' (every screen, the default for npm run dev).
const VIEW = process.env.VIEW || 'all';

export default defineConfig({
  plugins: [react(), viteSingleFile()],
  define: { __VIEW__: JSON.stringify(VIEW) },
  resolve: {
    alias: { 'view-pages': fileURLToPath(new URL(`./src/views/${VIEW}.js`, import.meta.url)) },
  },
  build: { chunkSizeWarningLimit: 2000, outDir: `dist/${VIEW}`, emptyOutDir: true },
});
