declare module 'virtual:docs-site' {
  import type { Component } from 'vue'
  import type { DocsPageMeta } from '@sparknest/ui-doc-preview-vue'
  export const pages: DocsPageMeta[]
  export const searchIndexUrl: string
  export const loaders: Record<string, () => Promise<{ default: Component }>>
}

declare module 'virtual:docs-iframes' {
  import type { Component } from 'vue'
  export const iframeLoaders: Record<string, () => Promise<{ default: Component }>>
}
