import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { prepareDocsBuild } from '@sparknest/vuepress-plugins-vue/docs-build'

export function prepareCedarDocs(destination) {
  const output = 'docs/.vuepress/public'
  prepareDocsBuild('cedar', process.cwd(), output, destination)
  // The shared generator uses authored permalinks for Markdown downloads.
  // Display the locale-qualified website URL in the index and source headers.
  const files = readdirSync(output).filter(name => /^llms.*\.txt$/.test(name))
  function collect(directory) {
    for (const entry of readdirSync(join(output, directory), { withFileTypes: true })) {
      const path = join(directory, entry.name)
      if (entry.isDirectory()) collect(path)
      else if (entry.name.endsWith('.md')) files.push(path)
    }
  }
  collect('llms')
  for (const file of files) {
    const path = join(output, file)
    const original = readFileSync(path, 'utf8')
    const content = original.replace(
      /(^.*?\]\(\.\/llms\/[^)]+\.md\): |^\uFEFF?<!-- Source: [^\n]+; page: )(\/[^\s]*)(?= -->|$)/gm,
      (_, prefix, route) => prefix + (route.startsWith('/en/') ? '/en-US/' + route.slice(4) : '/zh-CN' + route),
    )
    if (content !== original) writeFileSync(path, content)
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) prepareCedarDocs()
