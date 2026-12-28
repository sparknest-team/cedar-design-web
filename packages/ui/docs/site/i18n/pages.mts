import { readFileSync } from 'node:fs'
import groups from '@sparknest/ui-doc-preview-vue/demo-groups.json' with { type: 'json' }
import type { VueMarkdownDocsPageSpec } from '@sparknest/ui-doc-preview-vue/vite'
import { publicPath } from './public-path.mts'

const labels = new Map(
  Object.values(groups).flatMap((entries) => entries.map((group) => [group.title, group.en] as const)),
)

export function buildLocalizedFallbackPages(pages: VueMarkdownDocsPageSpec[]): VueMarkdownDocsPageSpec[] {
  const routes = new Set(pages.map((candidate) => candidate.path))
  const fallbacks: VueMarkdownDocsPageSpec[] = []

  for (const page of pages) {
    if (!page.filePath || !page.path.startsWith('/zh-CN/')) continue
    const englishPath = `/en-US${page.path.replace(/^\/zh-CN\//, '/')}`
    if (routes.has(englishPath)) continue
    routes.add(englishPath)

    const raw = page.content ?? readFileSync(page.filePath, 'utf8')
    let content = raw.replace(/^---[\s\S]*?---\s*/, '')
    content = content.replace(/(\]\()((?:\/[\w.-]+)+\/?)(?=[#?)])/g, (link, start, target) => {
      const localized = publicPath(target)
      return localized.startsWith('/zh-CN/') && routes.has(localized)
        ? start + '/en-US/' + localized.slice(7)
        : link
    })
    content = content
      .replace(/^## (.+)$/gm, (heading, title) =>
        title === '案例' ? '## Examples' : labels.has(title) ? `## ${labels.get(title)}` : heading,
      )
      .replace(
        '两端使用同一份实现和示例，组件前缀、主题基础变量与注册入口各自保留。',
        'Both libraries share implementation and examples, with separate prefixes, theme tokens and registration.',
      )
    content = `> Some documentation on this page is available in Chinese only. Component built-in messages follow English; untranslated example text remains in its original language.\n\n${content}`

    fallbacks.push({
      filePath: page.filePath,
      path: englishPath,
      lang: 'en-US',
      content,
      frontmatter: {
        ...(page.frontmatter ?? {}),
        permalink: englishPath,
        lang: 'en-US',
        localizedFrom: page.path,
      },
    })
  }

  return fallbacks
}
