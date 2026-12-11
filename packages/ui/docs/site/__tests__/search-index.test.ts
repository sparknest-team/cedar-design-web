// @vitest-environment node
import { expect, test } from 'vitest'
import { renderMarkdownDocument } from '@sparknest/ui-doc-preview-vue/vite'

test('all section headings and searchable markdown text are extracted deterministically', () => {
  const md = '# Scheduler\n\n## Snapshot\n\nCopy verification token\n\n| Field | Meaning |\n| --- | --- |\n| timezone | TableSentinel |\n'
  const result = renderMarkdownDocument({
    source: md,
    filePath: '/virtual/scheduler/README.en-US.md',
    root: '/virtual',
  })
  expect(result.title).toBe('Scheduler')
  expect(result.headers).toEqual([{ level: 2, title: 'Snapshot', slug: 'snapshot' }])
  expect(result.searchText).toContain('TableSentinel')
  expect(result.searchText).toContain('verification')
})
