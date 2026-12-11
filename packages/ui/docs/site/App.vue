<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  DemoIframeView,
  DocsShell,
  provideDocsContext,
  useDocsDirection,
} from '@sparknest/ui-doc-preview-vue'
import { pages } from 'virtual:docs-site'
import { iframeLoaders } from 'virtual:docs-iframes'
import { ThemeProvider } from '../../src/theme-provider'
import { docsTheme } from './theme-config'
import CedarThemeMenu from './components/CedarThemeMenu.vue'
import { zhNavBar } from './configs/navbar/zh'
import { translateNavigation } from './i18n/navigation'
import { enSideBar, zhSideBar } from './configs/sidebar'

useDocsDirection()
const route = useRoute()
const isIframeMode = typeof window !== 'undefined' && window.location.pathname.endsWith('-iframe.html')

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
const dark = computed(() => docsTheme.value === 'dark')
const frontmatter = computed(() => currentPage.value?.frontmatter ?? {})
const headers = computed(() => currentPage.value?.headers ?? [])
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
  const table = lang.value === 'en-US' ? enSideBar : zhSideBar
  const matchedKey = Object.keys(table)
    .filter((prefix) => route.path.startsWith(prefix))
    .sort((a, b) => b.length - a.length)[0]
  return matchedKey ? table[matchedKey] : []
})

const searchDocs = computed(() =>
  pages.map((p) => ({
    path: p.path,
    title: p.title,
    lang: p.lang,
    excerpt: (p.searchText ?? '').slice(0, 120),
  })),
)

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
    <DocsShell
      v-else
      title="Cedar Design Web"
      :logo="logoUrl"
      :home-path="`/${lang}/`"
      :navbar="activeNavbar"
      :sidebar="activeSidebar"
      :search-docs="searchDocs"
    >
      <template #navbar-end>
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
