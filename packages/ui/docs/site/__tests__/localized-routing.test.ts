// @vitest-environment node
import { expect, test } from 'vitest'
import { resolveCedarDocPage } from '../i18n/routes'
import { buildLocalizedFallbackPages } from '../i18n/pages'
import { translateNavigation } from '../i18n/navigation'
import { zhNavBar } from '../configs/navbar/zh'

test('English fallbacks preserve canonical Chinese routes cleanly', () => {
  const docsRoot = '/repo/packages/ui/docs'
  const showcase = resolveCedarDocPage(docsRoot, '/repo/packages/ui/docs/showcase/README.md', '---\npermalink: /showcase/\n---\n# 特色与场景\n')
  const quickstart = resolveCedarDocPage(docsRoot, '/repo/packages/ui/docs/guide/quickstart.md', '---\npermalink: /guide/quickstart/\n---\n# 快速开始\n')
  expect(showcase.path).toBe('/zh-CN/showcase/')
  expect(quickstart.path).toBe('/zh-CN/guide/quickstart/')

  const fallbacks = buildLocalizedFallbackPages([
    { filePath: '/repo/packages/ui/docs/showcase/README.md', ...showcase, frontmatter: {} },
    { filePath: '/repo/packages/ui/docs/guide/quickstart.md', ...quickstart, frontmatter: {} },
  ])
  expect(fallbacks.map((p) => p.path)).toEqual(['/en-US/showcase/', '/en-US/guide/quickstart/'])
  expect(fallbacks.every((p) => p.frontmatter?.localizedFrom?.startsWith('/zh-CN/'))).toBe(true)
})

test('canonical navigation and translated prefixes remain stable across repeated use', () => {
  expect(zhNavBar).toContainEqual(expect.objectContaining({ text: '组件', link: '/zh-CN/components/button/' }))
  const input = [
    { text: '特色与场景', link: '/showcase/', children: ['/showcase/forms/', '/en-US/showcase/themes/', '//example.com'] },
  ]
  const translated = translateNavigation(input)
  expect(translated[0].link).toBe('/en-US/showcase/')
  expect(translated[0].children).toEqual(['/en-US/showcase/forms/', '/en-US/showcase/themes/', '//example.com'])
  expect(translateNavigation(translated)).toEqual(translated)
  expect(input[0].link).toBe('/showcase/')
})
