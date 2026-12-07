import { glob, readFile, realpath } from 'node:fs/promises'
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'

const source = await realpath(process.argv[2] ?? fileURLToPath(new URL('../../packages/ui/src/', import.meta.url)))
const server = new McpServer({ name: 'cedar-vue', version: '1.0.0' })
const locale = z.enum(['zh-CN', 'en-US']).default('zh-CN')
const component = z.string().min(1).describe('Component id from search_components, e.g. select or date-picker')
const result = (text) => ({ content: [{ type: 'text', text }] })

async function readSource(path) {
  const target = await realpath(path)
  const rel = relative(source, target)
  if (rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel)) throw new Error('Outside Cedar source tree')
  return readFile(target, 'utf8')
}

async function pages(language) {
  const filename = language === 'en-US' ? 'README.en-US.md' : 'README.md'
  const prefix = language === 'en-US' ? '/en/components/' : '/components/'
  const docs = []
  for await (const path of glob('**/' + filename, { cwd: source })) {
    const file = resolve(source, path)
    const markdown = await readSource(file)
    const route = markdown.match(/^permalink:\s*(\S+)\s*$/m)?.[1]
    if (!route?.startsWith(prefix)) continue
    const id = route.slice(prefix.length).replace(/\/$/, '')
    const title = markdown.match(/^#\s+(.+)$/m)?.[1] ?? id
    docs.push({ id, title, file, markdown })
  }
  return docs
}

async function getPage(id, language) {
  const page = (await pages(language)).find((entry) => entry.id === id.toLowerCase())
  if (!page) throw new Error('Unknown component for ' + language + ': ' + id + '. Use search_components.')
  return page
}

server.registerTool(
  'search_components',
  {
    description:
      'Find Cedar Vue component ids by name, title or literal documentation keyword. Omit query to list all.',
    inputSchema: { query: z.string().default(''), locale },
  },
  async ({ query, locale }) => {
    const term = query.trim().toLowerCase()
    const matches = (await pages(locale))
      .map((page) => {
        const name = (page.id + ' ' + page.title).toLowerCase()
        const rank = page.id === term ? 0 : name.includes(term) ? 1 : 2
        return { page, rank }
      })
      .filter(({ page, rank }) => rank < 2 || page.markdown.toLowerCase().includes(term))
      .sort((a, b) => a.rank - b.rank || a.page.id.localeCompare(b.page.id))
    return result(matches.map(({ page }) => page.id + ' — ' + page.title).join('\n') || 'No matching component.')
  },
)

server.registerTool(
  'get_component',
  {
    description:
      'Read the current Cedar Vue component Markdown including API tables and demo src references. Use get_demo for Vue source.',
    inputSchema: { component, locale },
  },
  async ({ component, locale }) => result((await getPage(component, locale)).markdown),
)

server.registerTool(
  'get_demo',
  {
    description:
      'Read the complete current Vue source of a demo referenced by this component in the selected language.',
    inputSchema: {
      component,
      locale,
      src: z.string().describe('Exact demo src from get_component, including its relative path'),
    },
  },
  async ({ component, locale, src }) => {
    const page = await getPage(component, locale)
    const references = Array.from(
      page.markdown.matchAll(/<demo\b[^>]*?\ssrc\s*=\s*(["'])(.*?)\1/gi),
      (match) => match[2],
    )
    if (!src.endsWith('.vue') || !references.includes(src))
      throw new Error('Demo is not referenced by this component page: ' + src)
    return result(await readSource(resolve(dirname(page.file), src)))
  },
)

await server.connect(new StdioServerTransport())
