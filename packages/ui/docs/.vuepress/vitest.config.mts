import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { sfcFs } from '../../scripts/testing/sfc-fs.mjs'

export default defineConfig({
  // Shared demo sources must use the host site's VuePress instance as well.
  resolve: { dedupe: ['vuepress'] },
  plugins: [vue({ script: { fs: sfcFs } })],
  server: { host: '127.0.0.1' },
  test: {
    environment: 'node',
    pool: 'forks',
    maxWorkers: 2,
    clearMocks: false,
    include: ['docs/.vuepress/**/*.test.ts'],
  },
})
