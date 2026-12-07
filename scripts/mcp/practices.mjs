import { glob, readFile, realpath } from 'node:fs/promises'
import { dirname, relative, resolve, sep } from 'node:path'

// Only authored pages that show a public business demo become recommendations.
// Both locale layouts used by the docs site are supported.
export async function readPractices(docs, locale, demoReferences) {
  const patterns = locale === 'zh-CN' ? ['practices/*.md'] : ['practices/*.en-US.md', 'en/practices/*.md']
  const prefix = locale === 'zh-CN' ? '/practices/' : '/en/practices/'
  const pages = []
  const files = Object.create(null)
  for await (const path of glob(patterns, { cwd: docs })) {
    const markdown = await readFile(resolve(docs, path), 'utf8')
    const front = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(markdown)
    const route = front?.[1].match(/^permalink:[ \t]*(\S+)/m)?.[1]
    if (!route?.startsWith(prefix)) continue
    const refs = demoReferences(markdown.slice(front[0].length))
    if (!refs.length) continue
    const id = route.slice(prefix.length).replace(/\/$/, '') || 'overview'
    const title = front[1].match(/^title:[ \t]*(.+)$/m)?.[1]?.trim() ?? id
    const recommendation = markdown.match(/^## (?:适用场景|When to use)\s*\n([^#\n][^\n]*)/m)?.[1]?.trim()
    const summary =
      recommendation ??
      markdown
        .slice(front[0].length)
        .split(/\r?\n\s*\r?\n/)
        .map((p) => p.trim())
        .find((p) => p && !/^[#<\[]/.test(p)) ??
      ''
    const entries = []
    const needed = new Set()
    async function collect(file) {
      const actual = await realpath(file)
      const key = relative(docs, actual).split(sep).join('/')
      if (!/^(?:en\/)?practices\/__demos__\/.+\.(?:vue|[cm]?[jt]s|css|less)$/.test(key)) {
        throw new Error('Unsupported practice source in ' + route + ': ' + key)
      }
      if (needed.has(key)) return key
      needed.add(key)
      const code = (files[key] ??= await readFile(actual, 'utf8'))
      // Follow local module imports (including re-exports) and SFC external blocks.
      const imports = code.matchAll(
        /(?:\bfrom\s*|\bimport\s*(?:\(\s*)?|<(?:script|style|template)\b[^>]*?\bsrc\s*=\s*)["'](\.{1,2}\/[^"']+)["']/g,
      )
      for (const [, specifier] of imports) await collect(resolve(dirname(actual), specifier))
      return key
    }
    for (const ref of refs) entries.push(await collect(resolve(docs, dirname(path), ref)))
    if (pages.some((p) => p.id === id)) throw new Error('Duplicate practice route: ' + route)
    pages.push({ id, route, title, summary, markdown, entries, files: [...needed] })
  }
  return { pages: pages.sort((a, b) => a.id.localeCompare(b.id)), files }
}

export function findPractices(pages, query, locale) {
  const term = query.toLowerCase().trim()
  if (!term) return pages
  const words = Array.from(new Intl.Segmenter(locale, { granularity: 'word' }).segment(term))
    .filter((w) => w.isWordLike && w.segment.length > 1)
    .map((w) => w.segment)
  return pages
    .map((page) => {
      const heading = [page.id, page.title, page.summary].join(' ').toLowerCase()
      const body = page.markdown.split('## 实现与边界')[0].toLowerCase()
      let score = heading.includes(term) ? 10 : 0
      for (const word of new Set([term, ...words])) {
        if (heading.includes(word)) score += 4
        else if (body.includes(word)) score += 2
      }
      return { page, score }
    })
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((hit) => hit.page)
}
