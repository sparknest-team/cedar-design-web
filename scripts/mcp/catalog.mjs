import { glob, readFile, realpath } from 'node:fs/promises'
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path'
import { readPractices } from './practices.mjs'

export function demoReferences(markdown) {
  return Array.from(markdown.matchAll(/<demo\b[^>]*?\ssrc\s*=\s*(["'])(.*?)\1/gi), (match) => match[2])
}

export function liveCatalog(source) {
  async function readSource(path) {
    const target = await realpath(path)
    const rel = relative(source, target)
    if (rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel)) throw new Error('Outside Cedar source tree')
    return readFile(target, 'utf8')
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
    return docs
  }

  return {
    pages,
    practices: (locale) => readPractices(resolve(source, '../docs'), locale, demoReferences),
    readDemo: (page, src) => readSource(resolve(dirname(page.file), src)),
  }
}
