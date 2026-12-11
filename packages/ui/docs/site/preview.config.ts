import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  root: fileURLToPath(new URL('../../../', import.meta.url)),
  base: process.env.FX_BASE || '/',
  build: { outDir: 'dist' },
  preview: { host: '127.0.0.1', port: 4173 },
})
