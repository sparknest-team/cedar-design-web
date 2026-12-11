import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { sfcFs } from '../../scripts/testing/sfc-fs.mjs'

export default defineConfig({
  plugins: [vue({ script: { fs: sfcFs } })],
  server: { host: '127.0.0.1' },
  test: {
    environment: 'node',
    pool: 'forks',
    maxWorkers: 2,
    clearMocks: false,
    include: ['docs/site/__tests__/*.test.ts'],
  },
})
