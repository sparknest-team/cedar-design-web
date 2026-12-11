import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const root = fileURLToPath(new URL('../../', import.meta.url))

test('published UI and install lifecycle do not depend on patch-package', () => {
  const rootManifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  const uiManifest = JSON.parse(readFileSync(join(root, 'packages/ui/package.json'), 'utf8'))
  for (const manifest of [rootManifest, uiManifest]) {
    for (const field of ['dependencies', 'devDependencies', 'optionalDependencies', 'peerDependencies'])
      assert.equal(manifest[field]?.['patch-package'], undefined)
    assert.ok(!Object.values(manifest.scripts || {}).some((script) => /\bpatch-package\b/.test(script)))
  }
  // pnpm 10 把 patchedDependencies 从 package.json 的 pnpm 字段搬到 pnpm-workspace.yaml，
  // 这里跟着读真源，并顺手确认旧位置确实已经空了。
  const { parse: parseYaml } = require('yaml')
  const workspace = parseYaml(readFileSync(join(root, 'pnpm-workspace.yaml'), 'utf8'))
  assert.equal(workspace.pnpm?.patchedDependencies, undefined, 'patchedDependencies 必须只声明在 pnpm-workspace.yaml')

  // 正向：每条声明都必须指向真实存在的补丁文件（允许全部移除后为空）。
  const declared = Object.entries(workspace.patchedDependencies ?? {})
  for (const [selector, patchPath] of declared) {
    assert.ok(existsSync(join(root, patchPath)), `${selector} 声明的补丁文件不存在: ${patchPath}`)
  }

  // 反向：patches/ 下不允许留下没被任何声明引用的孤儿补丁。
  // 依赖升级后忘记清理会留下僵尸补丁，只做正向断言发现不了。
  const referenced = new Set(declared.map(([, patchPath]) => patchPath))
  const patchesDir = join(root, 'patches')
  const orphans = existsSync(patchesDir)
    ? readdirSync(patchesDir)
        .filter((file) => file.endsWith('.patch') && !referenced.has(`patches/${file}`))
        .sort()
    : []
  assert.deepEqual(orphans, [], `patches/ 下存在未被 patchedDependencies 引用的补丁: ${orphans.join(', ')}`)
})
