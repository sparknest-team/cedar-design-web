import type { NavbarConfig } from '@vuepress/theme-default'

export const zhNavBar: NavbarConfig = [
  { text: '开始使用', link: '/zh-CN/guide/quickstart/', activeMatch: '^/(?:zh-CN|en-US)/(?:guide/(?!ai/|mcp/|solutions/|skills/|tools/|llms/)|themes/|changelog/|showcase/|practices/(?:$|dashboard/|list/|card/|detail/|form/|result/|description/|utility-spec/))' },
  { text: '组件', link: '/zh-CN/components/button/', activeMatch: '^/(?:zh-CN|en-US)/(?:components/|practices/(?:accessibility-spec|component-spec|token-spec|ai-collaboration))' },
  { text: 'AI 与工具', link: '/zh-CN/guide/ai/', activeMatch: '^/(?:zh-CN|en-US)/guide/(?:ai|mcp|solutions|skills|tools|llms)/' },
]
