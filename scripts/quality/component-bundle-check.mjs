import assert from 'node:assert/strict'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ENGLISH_SENTINELS = [
  'Finish editing the current field first.',
  'Omitted breadcrumb items',
  'Task schedule',
  'Color saturation and brightness',
]

const LIGHTWEIGHT_COMPONENTS = ['button', 'empty', 'alert', 'tag', 'badge', 'space', 'config-provider']

const HEAVY_LOCALE_OR_DEP_PATTERNS = [
  /(?:^|\/)b-validate(?:\/|$)/,
  /locale\/defaults\/calendar\.js$/,
  /locale\/defaults\/date-picker\.js$/,
  /locale\/defaults\/scheduler\.js$/,
  /locale\/defaults\/form\.js$/,
  /locale\/defaults\/table\.js$/,
]

function loadEsbuild(uiPkgPath) {
  const req = createRequire(uiPkgPath)
  try {
    return req('esbuild')
  } catch {
    const viteReq = createRequire(req.resolve('vite'))
    return viteReq('esbuild')
  }
}

export async function verifyComponentBundles(rootDir = process.cwd()) {
  const root = resolve(rootDir)
  const uiRoot = resolve(root, 'packages/ui')
  const uiPkgPath = resolve(uiRoot, 'package.json')
  const uiPkg = JSON.parse(readFileSync(uiPkgPath, 'utf8'))
  const esRoot = resolve(uiRoot, 'es')
  assert.ok(existsSync(esRoot), `Missing compiled ESM output at ${esRoot}; run pnpm build:lib first`)

  const esbuild = loadEsbuild(uiPkgPath)
  const externalDeps = ['vue', '@vue/*', ...Object.keys(uiPkg.dependencies ?? {}).flatMap((dep) => [dep, `${dep}/*`])]

  const entries = readdirSync(esRoot, { withFileTypes: true })
    .filter(
      (entry) => entry.isDirectory() && entry.name !== 'locale' && existsSync(resolve(esRoot, entry.name, 'index.js')),
    )
    .map((entry) => entry.name)
    .sort()

  for (const required of [
    'scheduler',
    'date',
    'form',
    'table',
    'upload',
    'empty',
    'config-provider',
    ...LIGHTWEIGHT_COMPONENTS,
  ]) {
    assert.ok(entries.includes(required), `Expected compiled component entry "${required}" in ${esRoot}`)
  }

  for (const entry of entries) {
    const entryFile = resolve(esRoot, entry, 'index.js')
    const result = await esbuild.build({
      entryPoints: [entryFile],
      bundle: true,
      write: false,
      metafile: true,
      format: 'esm',
      platform: 'browser',
      treeShaking: true,
      external: externalDeps,
      logLevel: 'silent',
    })

    const code = result.outputFiles[0].text
    const inputs = Object.keys(result.metafile.inputs).map((p) => p.replaceAll('\\', '/'))
    const externalImports = Object.values(result.metafile.inputs).flatMap((info) =>
      info.imports.filter((imp) => imp.external).map((imp) => imp.path),
    )

    for (const input of inputs) {
      assert.ok(
        !/\/locale\/lang\/(?:en-us|zh-tw|zh-hk|ja-jp|fa-ir)\.js$/.test(input),
        `[${entry}] single-component bundle leaked non-default language pack module: ${input}`,
      )
      assert.ok(
        !input.endsWith('/locale/lang/zh-cn.js'),
        `[${entry}] single-component bundle pulled full zh-cn language pack instead of default slice: ${input}`,
      )
      assert.ok(
        !input.endsWith('/locale/index.js'),
        `[${entry}] single-component bundle pulled full locale barrel: ${input}`,
      )
    }

    for (const sentinel of ENGLISH_SENTINELS) {
      assert.ok(
        !code.includes(sentinel),
        `[${entry}] single-component bundle leaked English locale sentinel string: "${sentinel}"`,
      )
    }

    if (LIGHTWEIGHT_COMPONENTS.includes(entry)) {
      for (const pattern of HEAVY_LOCALE_OR_DEP_PATTERNS) {
        for (const input of inputs) {
          assert.ok(
            !pattern.test(input),
            `[${entry}] lightweight component bundle pulled unrelated heavy module: ${input}`,
          )
        }
        for (const spec of externalImports) {
          assert.ok(
            !pattern.test(spec),
            `[${entry}] lightweight component bundle pulled unrelated heavy dependency: ${spec}`,
          )
        }
      }
    }
  }

  // Verify consumer subpath imports (@cedar-design/ui-vue/locale/en-US + Empty + ConfigProvider)
  const tempDir = mkdtempSync(resolve(tmpdir(), 'cedar-locale-consumer-'))
  try {
    writeFileSync(
      resolve(tempDir, 'package.json'),
      JSON.stringify({ name: 'cedar-consumer-test', private: true, type: 'module' }),
    )
    mkdirSync(resolve(tempDir, 'node_modules/@cedar-design'), { recursive: true })
    symlinkSync(uiRoot, resolve(tempDir, 'node_modules/@cedar-design/ui-vue'), 'dir')

    const consumerEntry = resolve(tempDir, 'entry.mjs')
    writeFileSync(
      consumerEntry,
      [
        "import Empty from '@cedar-design/ui-vue/empty'",
        "import ConfigProvider from '@cedar-design/ui-vue/config-provider'",
        "import cedarEnUS, { cedarEnUS as namedEnUS } from '@cedar-design/ui-vue/locale/en-US'",
        'export { Empty, ConfigProvider, cedarEnUS, namedEnUS }',
      ].join('\n'),
    )

    const consumerBundle = await esbuild.build({
      entryPoints: [consumerEntry],
      bundle: true,
      write: false,
      metafile: true,
      format: 'esm',
      platform: 'browser',
      treeShaking: true,
      external: externalDeps,
      logLevel: 'silent',
    })

    const consumerInputs = Object.keys(consumerBundle.metafile.inputs).map((p) => p.replaceAll('\\', '/'))
    const consumerExternalImports = Object.values(consumerBundle.metafile.inputs).flatMap((info) =>
      info.imports.filter((imp) => imp.external).map((imp) => imp.path),
    )

    assert.ok(
      consumerInputs.some((input) => input.endsWith('/es/locale/lang/en-us.js')),
      'Consumer bundle must resolve @cedar-design/ui-vue/locale/en-US to es/locale/lang/en-us.js',
    )
    assert.ok(
      !consumerInputs.some((input) => input.endsWith('/locale/lang/zh-cn.js')),
      'Consumer bundle importing Empty + ConfigProvider + locale/en-US must NOT pull in full zh-cn.js pack',
    )
    assert.ok(
      !consumerInputs.some((input) => input.endsWith('/locale/index.js')),
      'Consumer bundle importing Empty + ConfigProvider + locale/en-US must NOT pull in locale/index.js barrel',
    )
    assert.ok(
      !consumerExternalImports.some((spec) => spec === 'b-validate' || spec.startsWith('b-validate/')),
      'Consumer bundle importing locale/en-US must NOT pull in b-validate runtime dependency',
    )

    // Verify Node ESM and CJS package.json#exports resolution for all locale subpaths
    const consumerReq = createRequire(resolve(tempDir, 'package.json'))
    for (const [subpath, expectedLocale, namedKey] of [
      ['@cedar-design/ui-vue/locale/en-US', 'en-US', 'cedarEnUS'],
      ['@cedar-design/ui-vue/locale/en-us', 'en-US', 'cedarEnUS'],
      ['@cedar-design/ui-vue/locale/lang/en-us', 'en-US', 'cedarEnUS'],
      ['@cedar-design/ui-vue/locale/zh-CN', 'zh-CN', 'cedarZhCN'],
      ['@cedar-design/ui-vue/locale/zh-cn', 'zh-CN', 'cedarZhCN'],
      ['@cedar-design/ui-vue/locale/lang/zh-cn', 'zh-CN', 'cedarZhCN'],
      ['@cedar-design/ui-vue/locale/zh-TW', 'zh-TW', 'cedarZhTW'],
      ['@cedar-design/ui-vue/locale/zh-tw', 'zh-TW', 'cedarZhTW'],
      ['@cedar-design/ui-vue/locale/lang/zh-tw', 'zh-TW', 'cedarZhTW'],
      ['@cedar-design/ui-vue/locale/zh-HK', 'zh-HK', 'cedarZhHK'],
      ['@cedar-design/ui-vue/locale/zh-hk', 'zh-HK', 'cedarZhHK'],
      ['@cedar-design/ui-vue/locale/lang/zh-hk', 'zh-HK', 'cedarZhHK'],
      ['@cedar-design/ui-vue/locale/ja-JP', 'ja-JP', 'cedarJaJP'],
      ['@cedar-design/ui-vue/locale/ja-jp', 'ja-JP', 'cedarJaJP'],
      ['@cedar-design/ui-vue/locale/lang/ja-jp', 'ja-JP', 'cedarJaJP'],
      ['@cedar-design/ui-vue/locale/fa-IR', 'fa-IR', 'cedarFaIR'],
      ['@cedar-design/ui-vue/locale/fa-ir', 'fa-IR', 'cedarFaIR'],
      ['@cedar-design/ui-vue/locale/lang/fa-ir', 'fa-IR', 'cedarFaIR'],
    ]) {
      const cjsResolved = consumerReq.resolve(subpath)
      const cjsMod = consumerReq(subpath)
      assert.equal(cjsMod.default.locale, expectedLocale, `CJS default export mismatch for ${subpath}`)
      assert.equal(cjsMod[namedKey].locale, expectedLocale, `CJS named export ${namedKey} mismatch for ${subpath}`)
      assert.ok(cjsResolved.endsWith('.cjs'), `Expected CJS resolution for ${subpath}, got ${cjsResolved}`)

      const runnerPath = resolve(tempDir, `check-${namedKey}-${Math.random().toString(36).slice(2)}.mjs`)
      writeFileSync(runnerPath, `export * as mod from ${JSON.stringify(subpath)}\n`)
      const esmMod = (await import(pathToFileURL(runnerPath).href)).mod
      assert.equal(esmMod.default.locale, expectedLocale, `ESM default export mismatch for ${subpath}`)
      assert.equal(esmMod[namedKey].locale, expectedLocale, `ESM named export ${namedKey} mismatch for ${subpath}`)
    }
  } finally {
    rmSync(tempDir, { recursive: true, force: true })
  }

  console.log(
    `Cedar component bundle gate passed: ${entries.length} single-component entries + consumer subpath bundle verified with zero locale leakage`,
  )
  return { entries: entries.length }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await verifyComponentBundles(process.argv[2] ?? process.cwd())
}
