// @vitest-environment node
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { expect, test } from 'vitest'
import { buildLocalizedFallbackPages } from '../i18n/pages.mts'

test('builds English fallback pages in source order and retains authored translations', async () => {
  const folder = await mkdtemp(join(tmpdir(), 'cedar-locale-test-'))
  try {
    const originals = await Promise.all(
      Array.from({ length: 12 }, async (_, i) => {
        const filePath = join(folder, `${i}.md`)
        await writeFile(filePath, `# Page ${i}\n\n## 案例\n\n## 基础示例\n`)
        return { filePath, path: `/zh-CN/page-${i}/`, lang: 'zh-CN', frontmatter: {} }
      }),
    )
    const authored = { path: '/en-US/page-4/', lang: 'en-US', frontmatter: { lang: 'en-US' } }
    const fallbacks = buildLocalizedFallbackPages([...originals, authored])
    expect(fallbacks.map((p) => p.path)).toEqual(
      originals.filter((_, i) => i !== 4).map((p) => `/en-US/page-${originals.indexOf(p)}/`),
    )
    expect(fallbacks.every((p) => p.content?.includes('## Examples') && p.content?.includes('## Basic examples'))).toBe(
      true,
    )
    expect(fallbacks.every((p) => typeof p.filePath === 'string' && p.frontmatter?.localizedFrom?.startsWith('/zh-CN/'))).toBe(
      true,
    )
  } finally {
    await rm(folder, { recursive: true, force: true })
  }
})
