// @vitest-environment node
import { expect, test } from 'vitest'
import { normalizeCedarDocLink, resolveCedarDocPage } from '../i18n/routes.mts'
import { buildLocalizedFallbackPages } from '../i18n/pages.mts'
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

test('resolveCedarDocPage normalizes parsed frontmatter actions and redirects', () => {
  const docsRoot = '/repo/packages/ui/docs'
  const zhHome = resolveCedarDocPage(
    docsRoot,
    '/repo/packages/ui/README.md',
    '---\npermalink: /\nhome: true\nactions:\n  - text: 快速上手\n    link: /guide/quickstart/\n---\n',
    { frontmatter: { permalink: '/', home: true, actions: [{ text: '快速上手', link: '/guide/quickstart/' }] } },
  )
  const enHome = resolveCedarDocPage(
    docsRoot,
    '/repo/packages/ui/docs/en/README.md',
    '---\npermalink: /en/\nhome: true\nactions:\n  - text: Get Started\n    link: /en/guide/quickstart/\n---\n',
    { frontmatter: { permalink: '/en/', home: true, actions: [{ text: 'Get Started', link: '/en/guide/quickstart/' }] } },
  )
  const themeRedirect = resolveCedarDocPage(
    docsRoot,
    '/repo/packages/ui/docs/guide/theme.en-US.md',
    '---\npermalink: /en/guide/theme/\nredirectTo: /en/themes/\n---\n',
    { frontmatter: { permalink: '/en/guide/theme/', redirectTo: '/en/themes/' } },
  )

  expect(zhHome.frontmatter?.actions).toEqual([{ text: '快速上手', link: '/zh-CN/guide/quickstart/' }])
  expect(enHome.frontmatter?.actions).toEqual([{ text: 'Get Started', link: '/en-US/guide/quickstart/' }])
  expect(themeRedirect.frontmatter?.redirectTo).toBe('/en-US/themes/')
})

test('normalizeCedarDocLink applies base prefix without double-prefixing or touching external links', () => {
  expect(normalizeCedarDocLink('/guide/quickstart/', '/vue/')).toBe('/vue/zh-CN/guide/quickstart/')
  expect(normalizeCedarDocLink('/vue/zh-CN/guide/quickstart/', '/vue/')).toBe('/vue/zh-CN/guide/quickstart/')
  expect(normalizeCedarDocLink('https://maple.show/', '/vue/')).toBe('https://maple.show/')
})

test('canonical navigation and translated prefixes remain stable across repeated use', () => {
  expect(zhNavBar).toContainEqual(expect.objectContaining({ text: '组件', link: '/zh-CN/components/button/' }))
  const input = [
    { text: '特色与场景', link: '/showcase/', children: ['/showcase/forms/', '/en-US/showcase/themes/', '//example.com'] },
    { text: 'Design Token 与 CSS 变量', link: '/zh-CN/guide/design-tokens/' },
  ]
  const translated = translateNavigation(input)
  expect(translated[0].link).toBe('/en-US/showcase/')
  expect(translated[0].children).toEqual(['/en-US/showcase/forms/', '/en-US/showcase/themes/', '//example.com'])
  expect(translated[1].text).toBe('Design Tokens and CSS Variables')
  expect(translateNavigation(translated)).toEqual(translated)
  expect(input[0].link).toBe('/showcase/')
})
