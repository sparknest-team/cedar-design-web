import type { DocsNavbarItem } from '@sparknest/ui-doc-preview-vue'

export const zhNavBar: DocsNavbarItem[] = [
  { text: '开始使用', link: '/zh-CN/guide/quickstart/', activeMatch: '^/(?:zh-CN|en-US)/(?:guide/(?!ai/|mcp/|solutions/|skills/|tools/|llms/)|themes/|changelog/|showcase/|practices/(?:$|dashboard/|list/|card/|detail/|form/|result/|alarm/|approval/|warehouse/|strategy/|schedule/|description/|utility-spec/))' },
  { text: '组件', link: '/zh-CN/components/button/', activeMatch: '^/(?:zh-CN|en-US)/(?:components/|practices/(?:accessibility-spec|component-spec|token-spec|ai-collaboration))' },
  { text: 'AI 与工具', link: '/zh-CN/guide/ai/', activeMatch: '^/(?:zh-CN|en-US)/guide/(?:ai|mcp|solutions|skills|tools|llms)/' },
]
