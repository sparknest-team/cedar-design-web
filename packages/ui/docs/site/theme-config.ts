import { ref } from 'vue'
export const docsTheme = ref<'light' | 'dark'>('light')

export type CedarDocsTheme = 'lightTheme' | 'darkTheme'

const STORAGE_KEY = 'CEDAR_DOCS_THEME'
const THEME_NAMES: readonly CedarDocsTheme[] = [
  'lightTheme',
  'darkTheme',
]


function isDocsTheme(value: string | null): value is CedarDocsTheme {
  return value !== null && THEME_NAMES.includes(value as CedarDocsTheme)
}

function isDark(theme: CedarDocsTheme) {
  return theme === 'darkTheme'
}

export function getDocsTheme(): CedarDocsTheme {
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (isDocsTheme(stored)) return stored
  return document.documentElement.dataset.theme === 'dark' ? 'darkTheme' : 'lightTheme'
}

export function setDocsTheme(theme: CedarDocsTheme, syncColorMode = true) {
  const mode = isDark(theme) ? 'dark' : 'light'
  docsTheme.value = mode
  window.localStorage.setItem(STORAGE_KEY, theme)
  const root = document.documentElement
  root.setAttribute('cedar-theme', mode)
  root.dataset.cedarDocsTheme = theme
  root.dataset.docsBrand = 'default'
  root.style.setProperty('color-scheme', mode)

  if (syncColorMode) {
    root.dataset.theme = mode
  }

  window.dispatchEvent(new CustomEvent<CedarDocsTheme>('cedar-docs-theme-change', { detail: theme }))
}

export function themeConfig() {
  setDocsTheme(getDocsTheme())

  const root = document.documentElement
  const observer = new MutationObserver(() => {
    const current = getDocsTheme()
    const wantsDark = root.dataset.theme === 'dark'
    const next: CedarDocsTheme = wantsDark ? 'darkTheme' : 'lightTheme'

    if (next !== current) setDocsTheme(next, false)
  })
  observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}
