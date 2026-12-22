import { existsSync } from 'node:fs'
import { glob, readFile, realpath } from 'node:fs/promises'
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path'
import { readPractices } from './practices.mjs'

export function demoReferences(markdown) {
  return Array.from(markdown.matchAll(/<demo\b[^>]*?\ssrc\s*=\s*(["'])(.*?)\1/gi), (match) => match[2])
}

export function liveCatalog(source) {
  const docsRoot = resolve(source, '../docs')

  async function readWithin(base, path, label) {
    const baseTarget = await realpath(base)
    const target = await realpath(path)
    const rel = relative(baseTarget, target)
    if (rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel)) throw new Error(`Outside Cedar ${label} tree`)
    return readFile(target, 'utf8')
  }

  function readSource(path) {
    return readWithin(source, path, 'source')
  }

  async function pages(language) {
    const filename = language === 'en-US' ? 'README.en-US.md' : 'README.md'
    const componentPrefix = language === 'en-US' ? '/en/components/' : '/components/'
    const stylePrefix = language === 'en-US' ? '/en/guide/style/' : '/guide/style/'
    const themesRoute = language === 'en-US' ? '/en/themes/' : '/themes/'
    const docs = []
    for await (const path of glob('**/' + filename, { cwd: source })) {
      const file = resolve(source, path)
      const markdown = await readSource(file)
      const route = markdown.match(/^permalink:\s*(\S+)\s*$/m)?.[1]
      let id
      if (route?.startsWith(componentPrefix)) id = route.slice(componentPrefix.length).replace(/\/$/, '')
      else if (route === themesRoute) id = 'themes'
      else if (route?.startsWith(stylePrefix) && route !== stylePrefix)
        id = 'style/' + route.slice(stylePrefix.length).replace(/\/$/, '')
      if (!id) continue
      const title = markdown.match(/^#\s+(.+)$/m)?.[1] ?? id
      docs.push({ id, title, file, route, markdown })
    }
    const candidates =
      language === 'en-US'
        ? [
            resolve(docsRoot, 'en/guide/design-tokens.md'),
            resolve(docsRoot, 'guide/design-tokens.en-US.md'),
            resolve(docsRoot, 'guide/design-tokens.md'),
          ]
        : [resolve(docsRoot, 'guide/design-tokens.md')]
    const tokenGuide = candidates.find((candidate) => existsSync(candidate))
    if (tokenGuide) {
      const markdown = await readWithin(docsRoot, tokenGuide, 'docs')
      const route =
        markdown.match(/^permalink:\s*(\S+)\s*$/m)?.[1] ??
        (language === 'en-US' ? '/en/guide/design-tokens/' : '/guide/design-tokens/')
      const title = markdown.match(/^#\s+(.+)$/m)?.[1] ?? 'design-tokens'
      docs.push({ id: 'design-tokens', title, file: tokenGuide, route, markdown })
    }
    return docs
  }

  return {
    pages,
    practices: (locale) => readPractices(docsRoot, locale, demoReferences),
    readDemo: (page, src) => readSource(resolve(dirname(page.file), src)),
  }
}
