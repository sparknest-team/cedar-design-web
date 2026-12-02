import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { dirname, relative, resolve, sep } from 'node:path'

const ui = resolve(import.meta.dirname, '../packages/ui')
const files = process.argv.slice(2).filter((file) => {
  const path = relative(ui, file)
  return path.startsWith('src' + sep) && /\.(?:vue|ts|tsx|js)$/.test(path)
})

if (files.length) {
  const require = createRequire(resolve(ui, 'package.json'))
  const manifest = require.resolve('oxlint/package.json')
  const cli = resolve(dirname(manifest), require(manifest).bin.oxlint)
  execFileSync(process.execPath, [cli, '--fix', '-c', resolve(ui, '.oxlintrc.json'), ...files], { stdio: 'inherit' })
}
