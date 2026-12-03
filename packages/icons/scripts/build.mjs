import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join, relative, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { normalizeVueTypeFiles } from '@sparknest/ui-build-vue'
import vue from '@vitejs/plugin-vue'
import {
  getChildren,
  isExportDeclaration,
  isExternalModuleReference,
  isImportDeclaration,
  isImportEqualsDeclaration,
  isImportTypeNode,
  isLiteralTypeNode,
  isStringLiteral,
} from 'typescript/ast'
import { API } from 'typescript/sync'
import { build } from 'vite'

const root = resolve(import.meta.dirname, '..')

function run(command, args) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(command, args, {
      cwd: root,
      stdio: 'inherit',
    })
    child.on('error', reject)
    child.on('exit', (code) =>
      code === 0 ? resolvePromise() : reject(new Error(`${command} exited with code ${code}`)),
    )
  })
}

await Promise.all(['es', 'lib', 'types'].map((dir) => rm(resolve(root, dir), { force: true, recursive: true })))

async function buildModules(format, outDir, extension) {
  await build({
    root,
    logLevel: 'warn',
    plugins: [vue()],
    build: {
      target: 'es2019',
      emptyOutDir: false,
      copyPublicDir: false,
      minify: false,
      outDir,
      rolldownOptions: {
        input: resolve(root, 'src/index.ts'),
        external: ['vue'],
        preserveEntrySignatures: 'strict',
        output: {
          format,
          preserveModules: true,
          preserveModulesRoot: resolve(root, 'src'),
          entryFileNames: `[name].${extension}`,
          exports: 'named',
        },
      },
    },
  })
}

async function writeIconDeclarations(directory) {
  using api = new API()
  const entries = await readdir(directory, { recursive: true, withFileTypes: true })
  const directories = new Set([
    directory,
    ...entries.filter((entry) => entry.isDirectory()).map((entry) => join(entry.parentPath, entry.name)),
  ])
  const files = new Map(
    entries
      .filter((entry) => entry.isFile() && entry.name.endsWith('.d.ts'))
      .map((entry) => {
        const file = join(entry.parentPath, entry.name)
        return [file, { uri: pathToFileURL(file).href }]
      }),
  )
  using program = api.createProgram([...files.values()], { noEmit: true, types: [] })
  const outputs = []
  for (const [file, document] of files) {
    const tree = program.getSourceFile(document)
    assert.ok(tree, `Cannot read declaration: ${file}`)
    const [diagnostic] = program.getSyntacticDiagnostics(document)
    if (diagnostic) throw new Error(`Cannot parse declaration: ${file}: ${diagnostic.text}`)
    const { text } = tree
    const edits = []

    function add(literal) {
      if (!literal || !isStringLiteral(literal) || !literal.text.startsWith('.')) return
      let specifier = literal.text
      const target = resolve(dirname(file), specifier)
      if (directories.has(target)) specifier = specifier === '.' ? './index' : `${specifier}/index`
      if (!files.has(resolve(dirname(file), `${specifier}.d.ts`)))
        throw new Error(`Unresolved declaration ${literal.text} in ${relative(directory, file)}`)
      edits.push({ start: literal.getStart(tree) + 1, end: literal.end - 1, specifier })
    }

    function visit(node) {
      if (isImportDeclaration(node) || isExportDeclaration(node)) add(node.moduleSpecifier)
      else if (isImportTypeNode(node) && isLiteralTypeNode(node.argument)) add(node.argument.literal)
      else if (isImportEqualsDeclaration(node) && isExternalModuleReference(node.moduleReference)) {
        add(node.moduleReference.expression)
      }
      getChildren(node, tree).forEach(visit)
    }

    visit(tree)
    edits.sort((a, b) => b.start - a.start)
    for (const [suffix, extension] of [
      ['.d.ts', 'js'],
      ['.d.cts', 'cjs'],
    ]) {
      let result = text
      for (const { start, end, specifier } of edits)
        result = result.slice(0, start) + `${specifier}.${extension}` + result.slice(end)
      outputs.push([file.slice(0, -'.d.ts'.length) + suffix, result])
    }
  }
  for (const [file, text] of outputs) await writeFile(file, text)
}

await run('tsc', ['--runExternalCode', '-p', 'tsconfig.build.json'])
await Promise.all([buildModules('es', 'es', 'mjs'), buildModules('cjs', 'lib', 'cjs')])
await normalizeVueTypeFiles(resolve(root, 'types'))
// The build package owns the Vue 3.2 transform and its compiler dependency.
await run('ui-compat-declarations', ['types'])
await writeIconDeclarations(resolve(root, 'types'))

// Webpack 4 resolves public icon subpaths from the filesystem.
const icons = (await readdir(resolve(root, 'es'), { withFileTypes: true }))
  .filter((entry) => entry.isDirectory() && entry.name.startsWith('icon-'))
  .map((entry) => entry.name)
const entries = new Set(icons.map((name) => name + '.js'))
for (const name of await readdir(root)) {
  if (/^icon-[a-z0-9-]+\.js$/.test(name) && !entries.has(name)) await rm(resolve(root, name))
}
await Promise.all(
  icons.map((name) => writeFile(resolve(root, name + '.js'), `export * from './es/${name}/index.mjs'\n`)),
)
