<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { DocsNavbarTools } from '@sparknest/ui-doc-preview-vue'
import { getDocsTheme, setDocsTheme, type CedarDocsTheme } from '../theme-config'

const route = useRoute()
const router = useRouter()
const currentTheme = ref<CedarDocsTheme>('lightTheme')
const english = computed(() => route.path.startsWith('/en-US/'))
const themeOptions = computed(() => [
  { value: 'lightTheme', label: english.value ? 'Default Light' : '默认亮色' },
  { value: 'darkTheme', label: english.value ? 'Default Dark' : '默认暗色' },
])

function selectTheme(value: string) {
  if (value === 'lightTheme' || value === 'darkTheme') {
    currentTheme.value = value
    setDocsTheme(value)
  }
}

function selectLanguage(value: string) {
  const path = route.path.replace(/^\/(?:zh-CN|en-US)(?=\/)/, '')
  router.push({ path: `/${value === 'en-US' ? 'en-US' : 'zh-CN'}${path || '/'}`, query: route.query, hash: route.hash })
}

function syncTheme(event: Event) {
  currentTheme.value = (event as CustomEvent<CedarDocsTheme>).detail
}

onMounted(() => {
  currentTheme.value = getDocsTheme()
  window.addEventListener('cedar-docs-theme-change', syncTheme)
})

onBeforeUnmount(() => {
  window.removeEventListener('cedar-docs-theme-change', syncTheme)
})
</script>

<template>
  <DocsNavbarTools
    class="cedar-docs-tools"
    repository="https://github.com/sparknest-team/cedar-design-web"
    :language="english ? 'en-US' : 'zh-CN'"
    :theme="currentTheme"
    :themes="themeOptions"
    @theme-change="selectTheme"
    @language-change="selectLanguage"
  />
</template>

<style scoped>
.cedar-docs-tools {
  --docs-tools-text: var(--site-text);
  --docs-tools-bg: var(--site-bg);
  --docs-tools-border: var(--site-line);
  --docs-tools-hover: var(--site-panel);
  --docs-tools-brand: var(--site-accent);
}
</style>
