import { defineConfig } from 'vite';
export default defineConfig({ esbuild: { jsx: 'automatic', jsxImportSource: 'preact' }, build: { target: 'es2020', chunkSizeWarningLimit: 900 }, test: { environment: 'node' } });
