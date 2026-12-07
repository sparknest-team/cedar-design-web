import { z } from 'zod'
import { demoReferences } from './catalog.mjs'

const locale = z.enum(['zh-CN', 'en-US']).default('zh-CN')
const component = z.string().min(1).describe('Component id from search_components, e.g. select or date-picker')
function result(text, version, route) {
  const content = [{ type: 'text', text }]
  if (version)
    content.push({
      type: 'text',
      text: `@cedar-design/ui-vue@${version}` + (route ? ` · Website: https://cedar.show${route}` : ''),
    })
  return { content }
}

async function getPage(pages, id, language) {
  const page = (await pages(language)).find((entry) => entry.id === id.toLowerCase())
  if (!page) throw new Error('Unknown component for ' + language + ': ' + id + '. Use search_components.')
  return page
}

export function registerTools(server, load, versionInput = {}) {
  server.registerTool(
    'search_components',
    {
      description:
        'Find Cedar Vue component ids by name, title or literal documentation keyword. Omit query to list all.',
      inputSchema: { ...versionInput, query: z.string().default(''), locale },
    },
    async ({ query, locale, version }) => {
      const catalog = await load(version)
      const term = query.trim().toLowerCase()
      const matches = (await catalog.pages(locale))
        .map((page) => {
          const name = (page.id + ' ' + page.title).toLowerCase()
          const rank = page.id === term ? 0 : name.includes(term) ? 1 : 2
          return { page, rank }
        })
        .filter(({ page, rank }) => rank < 2 || page.markdown.toLowerCase().includes(term))
        .sort((a, b) => a.rank - b.rank || a.page.id.localeCompare(b.page.id))
      return result(
        matches.map(({ page }) => page.id + ' — ' + page.title).join('\n') || 'No matching component.',
        version,
      )
    },
  )

  server.registerTool(
    'get_component',
    {
      description:
        'Read the current Cedar Vue component Markdown including API tables and demo src references. Use get_demo for Vue source.',
      inputSchema: { ...versionInput, component, locale },
    },
    async ({ component, locale, version }) => {
      const catalog = await load(version)
      const page = await getPage(catalog.pages, component, locale)
      return result(page.markdown, version, page.route)
    },
  )

  server.registerTool(
    'get_demo',
    {
      description:
        'Read the complete current Vue source of a demo referenced by this component in the selected language.',
      inputSchema: {
        ...versionInput,
        component,
        locale,
        src: z.string().describe('Exact demo src from get_component, including its relative path'),
      },
    },
    async ({ component, locale, src, version }) => {
      const catalog = await load(version)
      const page = await getPage(catalog.pages, component, locale)
      if (!src.endsWith('.vue') || !demoReferences(page.markdown).includes(src))
        throw new Error('Demo is not referenced by this component page: ' + src)
      return result(await catalog.readDemo(page, src), version, page.route)
    },
  )
}
