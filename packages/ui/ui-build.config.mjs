import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from '@cedar-design/cli-vue'

const root = import.meta.dirname
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))

export default defineConfig({
  root,
  releaseCheck: 'tsconfig.release-check.json',
  name: '@cedar-design/ui-vue',
  globalName: 'Cedar',
  bundleName: 'cedar',
  jsTarget: 'es2019',
  minifyUmd: true,
  umdExternal: ['vue'],
  external: ['vue', '@vue/shared', ...Object.keys(pkg.dependencies ?? {})],
  globals: {
    vue: 'Vue',
    '@vue/shared': 'VueShared',
  },
  tsconfig: 'tsconfig.unified-build.json',
})
