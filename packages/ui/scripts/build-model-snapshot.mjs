// Node 16 cannot require lodash-es. Bundle the two snapshot operations for CJS,
// preserving the ESM implementation's handling of Vue proxies around Maps and Sets.
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { build } from 'vite'

const root = resolve(import.meta.dirname, '..')
const require = createRequire(import.meta.url)
const license = await readFile(require.resolve('lodash-es/LICENSE'), 'utf8')
await build({
  root,
  configFile: false,
  logLevel: 'warn',
  define: { module: 'undefined', exports: 'undefined' },
  build: {
    target: 'es2019',
    outDir: 'lib/_utils',
    emptyOutDir: false,
    copyPublicDir: false,
    minify: false,
    lib: {
      entry: resolve(root, 'src/_utils/model-snapshot.ts'),
      formats: ['cjs'],
      fileName: () => 'model-snapshot.cjs',
    },
    rolldownOptions: { output: { banner: '/*!\n' + license + '\n*/' } },
  },
})
