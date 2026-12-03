import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import tailwind from '@tailwindcss/vite';
const local = path => fileURLToPath(new URL(path, import.meta.url));
export default defineConfig({
  base: './',
  plugins: [tailwind()],
  esbuild: { jsx: 'automatic' },
  resolve: { alias: { '@/utils': local('./vendor/align/utils'), '@/registry': local('./vendor/coss/registry') } },
});
