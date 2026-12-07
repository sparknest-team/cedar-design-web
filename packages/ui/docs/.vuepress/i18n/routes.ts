import { readFile } from 'node:fs/promises'
import { relative } from 'node:path'
import type { Plugin } from 'vuepress/core'

import { publicPath } from './public-path'

export function publicDocRoutes(): Plugin {
  return {
    name: 'cedar-public-doc-routes',
    async extendsPageOptions(options, app) {
      if (options.path || !options.filePath) return
      const content = options.content ?? await readFile(options.filePath, 'utf8')
      const header = /^---\r?\n([\s\S]*?)\r?\n---/.exec(content)
      const authored = header?.[1].match(/^permalink:\s*(\/\S*)\s*$/m)?.[1]
      const source = relative(app.dir.source(), options.filePath).replaceAll('\\', '/')
      const inferred = '/' + source.replace(/^\.\.\//, '').replace(/\.md$/, '.html')
      options.path = publicPath(authored ?? inferred)
      options.content = header ? content.replace(header[0], header[0].replace(
        /^(\s*(?:link|permalink|redirectTo):\s*)(\/\S*)$/gm,
        (_, key, path) => key + publicPath(path),
      )) : content
    },
    extendsPage(page) {
      // Only the published route should enter the router, including during HMR.
      page.pathInferred = page.path
    },
    extendsMarkdown(md) {
      const normalize = md.normalizeLink.bind(md)
      md.normalizeLink = link => normalize(publicPath(link))
    },
  }
}
