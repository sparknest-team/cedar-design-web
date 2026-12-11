import { relative } from 'node:path'
import { publicPath } from './public-path'

export function resolveCedarDocPage(docsRoot: string, filePath: string, rawContent: string) {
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
  }
}

export function normalizeCedarDocLink(href: string) {
  return publicPath(href)
}
