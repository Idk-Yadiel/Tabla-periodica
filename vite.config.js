import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: join(tmpdir(), 'tabla-periodica-build'),
    emptyOutDir: true,
    // Mantiene el JavaScript compilado en un formato legible para poder revisarlo
    // dentro del index.html autónomo.
    minify: false,
    rollupOptions: {
      input: 'dev.html',
      output: { format: 'iife' }
    }
  }
});
