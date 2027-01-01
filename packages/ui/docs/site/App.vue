<script setup lang="ts">
import { computed, defineAsyncComponent, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  DemoIframeView,
  DocsShell,
  provideDocsContext,
  useDocsDirection,
} from '@sparknest/ui-doc-preview-vue'
import { pages, searchIndexUrl } from 'virtual:docs-site'
import { iframeLoaders } from 'virtual:docs-iframes'
import { ThemeProvider } from '../../src/theme-provider'
import { docsTheme } from './theme-config'
import { zhNavBar } from './configs/navbar/zh'

const CedarThemeMenu = defineAsyncComponent(() => import('./components/CedarThemeMenu.vue'))
import { translateNavigation } from './i18n/navigation'
import { enSideBar, zhSideBar } from './configs/sidebar'

useDocsDirection()
const route = useRoute()
const isIframeMode = typeof window !== 'undefined' && window.location.pathname.endsWith('-iframe.html')
const isPlaygroundMode =
  typeof window !== 'undefined' &&
  !isIframeMode &&
  (new URLSearchParams(window.location.search).get('mode') === 'edit' ||
    window.location.hash.slice(1).startsWith('playground='))

const DemoWorkspace = defineAsyncComponent(async () => {
  const mod = (await import('@sparknest/ui-doc-preview-vue')) as Record<string, unknown>
  return (mod.DemoWorkspace as never) ?? { template: '<div />' }
})

async function loadLocalPlaygroundModules() {
  const [vue, ui, icons] = await Promise.all([
    import('vue'),
    import('../../src/index'),
    import('@cedar-design/icons-vue'),
    import('./playground-styles'),
  ])
  return {
    vue,
    '@cedar-design/ui-vue': ui,
    '@cedar-design/icons-vue': icons,
  }
}

const loadLocalPlaygroundCompiler = () => import('@vue/compiler-sfc/dist/compiler-sfc.esm-browser.js')

const currentPage = computed(() => {
  const normalized = route.path
  return (
    pages.find((p) => p.path === normalized) ??
    pages.find((p) => p.path === normalized.replace(/\/?$/, '/')) ??
    pages.find((p) => p.path === normalized + '.html')
  )
})

const lang = computed<'zh-CN' | 'en-US'>(() =>
  route.path.startsWith('/en-US/') || route.query.language === 'en-US' ? 'en-US' : 'zh-CN',
)
const typesHeadingPattern = /^(?:types?|类型|类型定义|type\s+definitions?)$/i
const dark = computed(() => docsTheme.value === 'dark')
const frontmatter = computed(() => currentPage.value?.frontmatter ?? {})
const headers = computed(() => {
  let inTypesSection = false
  return (currentPage.value?.headers ?? []).filter((header) => {
    if (header.level <= 2) {
      inTypesSection = header.level === 2 && typesHeadingPattern.test(header.title.trim())
      return true
    }
    return !(header.level === 3 && inTypesSection)
  })
})
const pageRef = computed(() => currentPage.value)
const pagesRef = computed(() => pages)

const baseUrl = import.meta.env.BASE_URL || '/'
const logoUrl = `${baseUrl}logo.svg`

provideDocsContext({
  lang,
  page: pageRef,
  frontmatter,
  headers,
  pages: pagesRef,
  dark,
  setDark: () => {},
  base: baseUrl,
})

const activeNavbar = computed(() => (lang.value === 'en-US' ? translateNavigation(zhNavBar) : zhNavBar))
const activeSidebar = computed(() => {
  if (frontmatter.value?.home === true || frontmatter.value?.sidebar === false) return []
  const table = lang.value === 'en-US' ? enSideBar : zhSideBar
  const matchedKey = Object.keys(table)
    .filter((prefix) => route.path.startsWith(prefix))
    .sort((a, b) => b.length - a.length)[0]
  return matchedKey ? table[matchedKey] : []
})

const notFound = ref(false)
watch(
  () => route.name,
  (name) => {
    notFound.value = name === 'not-found'
  },
  { immediate: true },
)
</script>

<template>
  <ThemeProvider :theme="docsTheme" style="display: contents">
    <DemoIframeView v-if="isIframeMode" :loaders="iframeLoaders" />
    <DemoWorkspace
      v-else-if="isPlaygroundMode"
      :load-local-modules="loadLocalPlaygroundModules"
      :load-local-compiler="loadLocalPlaygroundCompiler"
    />
    <DocsShell
      v-else
      title="Cedar Design Web"
      :logo="logoUrl"
      :home-path="`/${lang}/`"
      repository="https://github.com/sparknest-team/cedar-design-web"
      :navbar="activeNavbar"
      :sidebar="activeSidebar"
      :search-index-url="searchIndexUrl"
    >
      <template #navbar-end>
        <a
          class="ds-nav-link"
          href="https://themes.cedar.show/vue/"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ lang === 'en-US' ? 'Themes' : '主题广场' }}
        </a>
        <CedarThemeMenu />
      </template>
      <router-view v-if="!notFound" />
      <div v-else class="ds-md-doc">
        <h1>404</h1>
        <p>{{ lang === 'en-US' ? 'Page not found.' : '页面不存在。' }}</p>
      </div>
    </DocsShell>
  </ThemeProvider>
</template>
