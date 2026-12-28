import { relative } from 'node:path'
import { publicPath } from './public-path.mts'

function normalizeFrontmatterValue(value: unknown): unknown {
  if (typeof value === 'string') return value.startsWith('/') ? publicPath(value) : value
  if (Array.isArray(value)) return value.map(normalizeFrontmatterValue)
  if (!value || typeof value !== 'object') return value
  const next: Record<string, unknown> = { ...(value as Record<string, unknown>) }
  for (const key of ['link', 'permalink', 'redirectTo']) {
    if (typeof next[key] === 'string') {
      next[key] = publicPath(next[key] as string)
    }
  }
  if (Array.isArray(next.actions)) {
    next.actions = next.actions.map((action) => normalizeFrontmatterValue(action))
  }
  return next
}

export function resolveCedarDocPage(
  docsRoot: string,
  filePath: string,
  rawContent: string,
  parsed?: { frontmatter?: Record<string, unknown> },
) {
  const header = /^---\r?\n([\s\S]*?)\r?\n---/.exec(rawContent)
  const authored = header?.[1].match(/^permalink:\s*(\/\S*)\s*$/m)?.[1]
  const source = relative(docsRoot, filePath).replaceAll('\\', '/')
  const inferred = '/' + source.replace(/^\.\.\//, '').replace(/\.md$/, '.html')
  const path = publicPath(authored ?? inferred)
  const content = header
    ? rawContent.replace(
        header[0],
        header[0].replace(/^(\s*(?:link|permalink|redirectTo):\s*)(\/\S*)$/gm, (_, key, target) => key + publicPath(target)),
      )
    : rawContent
  return {
    path,
    lang: path.startsWith('/en-US/') ? 'en-US' : 'zh-CN',
    content,
    ...(parsed?.frontmatter
      ? { frontmatter: normalizeFrontmatterValue(parsed.frontmatter) as Record<string, unknown> }
      : {}),
  }
}

export function normalizeCedarDocLink(href: string, base = '/') {
  const target = publicPath(href)
  if (!target.startsWith('/') || target.startsWith('//')) return target
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  if (normalizedBase !== '/' && !target.startsWith(normalizedBase)) {
    return normalizedBase.slice(0, -1) + target
  }
  return target
}
