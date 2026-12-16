import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// Duas páginas: a home e o case completo do UmbraView, servido em /umbraview/.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        umbraview: resolve(import.meta.dirname, 'umbraview/index.html'),
      },
    },
  },
})
