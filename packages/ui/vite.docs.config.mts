import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { version as vueVersion } from 'vue'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import components from 'unplugin-vue-components/vite'
import AutoImport from 'unplugin-auto-import/vite'
import { browserTargets } from '@cedar-design/cli-vue'
import { CedarStyleImports } from '@cedar-design/resolver-vue'
import { vueMarkdownDocs } from '@sparknest/ui-doc-preview-vue/vite'
import uiPackage from './package.json' with { type: 'json' }
import previewPackage from '@sparknest/ui-doc-preview-vue/package.json' with { type: 'json' }
import sharedPackage from '../shared/package.json' with { type: 'json' }
import usePackage from '../use/package.json' with { type: 'json' }
import iconPackage from '../icons/package.json' with { type: 'json' }
import { prepareCedarDocs } from './scripts/prepare-docs.mjs'
import { resolveCedarDocPage, normalizeCedarDocLink } from './docs/site/i18n/routes.mts'
import { buildLocalizedFallbackPages } from './docs/site/i18n/pages.mts'
import {
  createSiteImportPlugin,
  createSiteResolver,
  getSiteComponentExcludes,
  readSiteExports,
} from './docs/site/site-imports.mts'
import { flattenStyleImports } from './docs/site/style-imports.mts'

const projRoot = fileURLToPath(new URL('./', import.meta.url))
const docsRoot = resolve(projRoot, 'docs')
const siteExports = readSiteExports(resolve(projRoot, 'src'))
const base = process.env.FX_BASE || '/'
const localPreviewRoot = resolve(projRoot, '../../../design-ui/packages/ui-doc-preview')
const hasLocalPreview = existsSync(resolve(localPreviewRoot, 'dist/index.js'))
// Pre-bundle dayjs together with all locale/plugin subpaths used by src/.
// In Vite 8 (Rolldown), chunk fileHash ignores chunk.exports, so discovering
// dayjs/locale/*.js lazily after dayjs leaves a stale dayjs.js missing export `t`.
const dayjsOptimizeDeps = [
  'dayjs',
  'dayjs/locale/zh-cn.js',
  'dayjs/locale/zh-tw.js',
  'dayjs/locale/zh-hk.js',
  'dayjs/locale/ja.js',
  'dayjs/locale/fa.js',
  'dayjs/plugin/advancedFormat.js',
  'dayjs/plugin/customParseFormat.js',
  'dayjs/plugin/isBetween.js',
  'dayjs/plugin/quarterOfYear.js',
  'dayjs/plugin/timezone.js',
  'dayjs/plugin/utc.js',
  'dayjs/plugin/weekOfYear.js',
  'dayjs/plugin/weekYear.js',
]
const pageFileByVirtualId = new Map<string, string>()

function virtualDocPageRelativeAssets(): Plugin {
  return {
    name: 'cedar-virtual-doc-page-assets',
    enforce: 'pre',
    resolveId(id, importer) {
      if (!importer || !id.startsWith('.')) return
      const match = importer.match(/(\/@ds-page\/\d+\.vue)(?:$|\?)/)
      const ownerFile = match ? pageFileByVirtualId.get(match[1]) : undefined
      if (ownerFile) {
        return this.resolve(id, ownerFile, { skipSelf: true })
      }
    },
  }
}

if (process.argv.includes('build')) prepareCedarDocs('dist')

function uploadMockPlugin(): Plugin {
  return {
    name: 'cedar-upload-mock',
    configureServer(server) {
      server.middlewares.use('/api/mock/upload', (request, response, next) => {
        if (request.method !== 'POST') {
          next()
          return
        }
        let receivedBytes = 0
        request.on('data', (chunk: Buffer) => {
          receivedBytes += chunk.length
        })
        request.on('end', () => {
          setTimeout(() => {
            response.statusCode = 200
            response.setHeader('Content-Type', 'application/json')
            response.end(
              JSON.stringify({
                code: 0,
                message: 'Upload completed',
                data: { url: '/upload-cat.jpg', receivedBytes },
              }),
            )
          }, 600)
        })
      })
    },
  }
}

export default defineConfig({
  base,
  publicDir: 'docs/site/public',
  define: {
    __DEMO_PLAYGROUND__: JSON.stringify({
      name: uiPackage.name,
      version: uiPackage.version,
      iconsVersion: iconPackage.version,
      vueVersion,
      demoDependencies: {
        ...uiPackage.dependencies,
        [sharedPackage.name]: sharedPackage.version,
        [usePackage.name]: usePackage.version,
        [iconPackage.name]: iconPackage.version,
        '@sparknest/ui-doc-preview-vue': /^link:|^file:/.test(uiPackage.devDependencies['@sparknest/ui-doc-preview-vue'])
          ? `^${previewPackage.version}`
          : uiPackage.devDependencies['@sparknest/ui-doc-preview-vue'],
        'vue-router': uiPackage.devDependencies['vue-router'],
      },
    }),
  },
  plugins: [
    uploadMockPlugin(),
    virtualDocPageRelativeAssets(),
    CedarStyleImports(),
    createSiteImportPlugin(resolve(projRoot, 'src'), siteExports),
    vueMarkdownDocs({
      docsDir: 'docs',
      pagePatterns: ['../README.md', '**/*.md', '../src/**/*.md'],
      ignorePatterns: ['site/**'],
      base,
      siteTitle: 'Cedar Design Web',
      resolvePage: (filePath, rawContent, parsed) => resolveCedarDocPage(docsRoot, filePath, rawContent, parsed),
      extraPages: (discovered) => {
        const extras = buildLocalizedFallbackPages(discovered)
        pageFileByVirtualId.clear()
        const allPages = [...discovered]
        for (const extra of extras) {
          if (extra && !allPages.some((p) => p.path === extra.path)) {
            allPages.push(extra)
          }
        }
        allPages.forEach((p, index) => {
          if (p.filePath) pageFileByVirtualId.set(`/@ds-page/${index}.vue`, p.filePath)
        })
        return extras
      },
      normalizeLink: (href) => normalizeCedarDocLink(href, base),
      components: {
        ShowcaseOverview: resolve(projRoot, 'docs/site/components/ShowcaseOverview.vue'),
        PlatformComparison: resolve(projRoot, 'docs/site/components/PlatformComparison.vue'),
        ComponentComparison: resolve(projRoot, 'docs/site/components/ComponentComparison.vue'),
      },
    }),
    vueJsx(),
    vue(),
    components({
      exclude: getSiteComponentExcludes(resolve(projRoot, 'src')),
      dts: process.env.CEDAR_DOCS_GENERATE_TYPES === '1',
      resolvers: [...createSiteResolver(resolve(projRoot, 'src'), siteExports)],
    }),
    AutoImport({
      exclude: getSiteComponentExcludes(resolve(projRoot, 'src')),
      resolvers: [...createSiteResolver(resolve(projRoot, 'src'), siteExports)],
      eslintrc: {
        enabled: process.env.CEDAR_DOCS_GENERATE_TYPES === '1',
      },
      dts: process.env.CEDAR_DOCS_GENERATE_TYPES === '1' ? 'docs/site/auto-imports.d.ts' : false,
    }),
    flattenStyleImports(resolve(projRoot, 'src')),
  ],
  css: {
    preprocessorMaxWorkers: 0,
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        silenceDeprecations: ['legacy-js-api', 'if-function'],
      },
      less: {
        javascriptEnabled: true,
      },
    },
  },
  optimizeDeps: {
    include: dayjsOptimizeDeps,
    ...(hasLocalPreview ? { exclude: ['@sparknest/ui-doc-preview-vue'] } : {}),
  },
  resolve: {
    dedupe: ['vue', 'vue-router'],
    alias: [
      ...(hasLocalPreview
        ? [
            { find: /^@sparknest\/ui-doc-preview-vue$/, replacement: resolve(localPreviewRoot, 'dist/index.js') },
            {
              find: /^@sparknest\/ui-doc-preview-vue\/style\.css$/,
              replacement: resolve(localPreviewRoot, 'dist/style.css'),
            },
          ]
        : []),
      { find: /^@cedar-design\/use-vue$/, replacement: resolve(projRoot, '../use/src/index.ts') },
      { find: /^@cedar-design\/ui-vue$/, replacement: resolve(projRoot, 'src/index.ts') },
      { find: /^@cedar-design\/ui-vue\/locale$/, replacement: resolve(projRoot, 'src/locale/index.ts') },
      { find: /^@cedar-design\/ui-vue\/locale\/(?:zh-CN|zh-cn|lang\/zh-cn)$/, replacement: resolve(projRoot, 'src/locale/lang/zh-cn.ts') },
      { find: /^@cedar-design\/ui-vue\/locale\/(?:en-US|en-us|lang\/en-us)$/, replacement: resolve(projRoot, 'src/locale/lang/en-us.ts') },
      { find: /^@cedar-design\/ui-vue\/locale\/(?:zh-TW|zh-tw|lang\/zh-tw)$/, replacement: resolve(projRoot, 'src/locale/lang/zh-tw.ts') },
      { find: /^@cedar-design\/ui-vue\/locale\/(?:zh-HK|zh-hk|lang\/zh-hk)$/, replacement: resolve(projRoot, 'src/locale/lang/zh-hk.ts') },
      { find: /^@cedar-design\/ui-vue\/locale\/(?:ja-JP|ja-jp|lang\/ja-jp)$/, replacement: resolve(projRoot, 'src/locale/lang/ja-jp.ts') },
      { find: /^@cedar-design\/ui-vue\/locale\/(?:fa-IR|fa-ir|lang\/fa-ir)$/, replacement: resolve(projRoot, 'src/locale/lang/fa-ir.ts') },
      { find: /^@cedar-design\/ui-vue\/(.+)\/style$/, replacement: resolve(projRoot, 'src/$1/style') },
    ],
  },
  server: {
    host: 'localhost',
    port: 9991,
    fs: hasLocalPreview
      ? {
          allow: [resolve(projRoot, '../..'), localPreviewRoot],
        }
      : undefined,
    watch: {
      ignored: ['**/ui/es/**', '**/ui/lib/**', '**/ui/umd/**'],
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
  build: {
    outDir: 'dist',
    cssCodeSplit: false,
    target: [...browserTargets],
    cssTarget: [...browserTargets],
    rolldownOptions: {
      output: {
        codeSplitting: {
          minSize: 20000,
          groups: [
            { name: 'vendor-vue', test: /node_modules\/(?:vue|@vue|vue-router)\// },
            { name: 'vendor-docs-shell', test: /(?:@sparknest\/ui-doc-preview-vue|packages\/ui-doc-preview\/)/ },
            { name: 'vendor-highlight', test: /node_modules\/(?:shiki|highlight\.js|prismjs)\// },
            { name: 'vendor-icons', test: /packages\/icons\// },
            {
              name: 'vendor-ui-core',
              test: (id) =>
                /packages\/(?:shared|use)\//.test(id) ||
                (/packages\/ui\/(?:src|es)\//.test(id) &&
                  !id.includes('__demos__') &&
                  !id.includes('/example/') &&
                  !id.includes('/examples/') &&
                  !id.includes('/docs/')),
            },
          ],
        },
      },
    },
  },
})
