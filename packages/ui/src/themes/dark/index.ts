import type { StyleVars } from '../../theme-provider'

/** 暗色：同步 `html[cedar-theme=dark]`，色阶/语义由 CSS `:root[cedar-theme=dark]` 覆盖 */
const dark: StyleVars = {
  '--c-color-scheme': 'dark',
  '--c-sys-color-surface-page': 'var(--c-sys-color-surface-page)',
  '--c-sys-color-content-primary': 'var(--c-sys-color-content-primary)',
  '--c-brand-1': '#00424d',
  '--c-brand-2': '#045e69',
  '--c-brand-3': '#0b7d85',
  '--c-brand-4': '#139da2',
  '--c-brand-5': '#1ebebe',
  '--c-brand-6': '#29cbc5',
  '--c-brand-7': '#52d8cf',
  '--c-brand-8': '#80e5db',
  '--c-brand-9': '#b3f2e9',
  '--c-brand-10': '#ebfffb',
  '--c-primary-1': '#00424d',
  '--c-primary-2': '#045e69',
  '--c-primary-3': '#0b7d85',
  '--c-primary-4': '#139da2',
  '--c-primary-5': '#1ebebe',
  '--c-primary-6': '#29cbc5',
  '--c-primary-7': '#52d8cf',
  '--c-primary-8': '#80e5db',
  '--c-primary-9': '#b3f2e9',
  '--c-primary-10': '#ebfffb',
}

export default dark
