import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps asset URLs relative, so the built site works on Render,
// GitHub Pages, or any static host without rewriting paths.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: 'dist' },
});
