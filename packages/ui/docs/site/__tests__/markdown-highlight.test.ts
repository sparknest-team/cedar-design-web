import { expect, test } from 'vitest'
import { renderMarkdownDocument } from '@sparknest/ui-doc-preview-vue/vite'

test('Markdown highlighting retains tokens, UTF-8 text, and escapes unsafe unknown blocks', () => {
  const { html } = renderMarkdownDocument({
    source: '# Highlight\n\n```ts\nconst value: string = "中文"\nconsole.log(value)\n```\n\n```unknown\n<script>alert(1)</script>\n```\n',
    filePath: '/virtual/README.md',
    root: '/virtual',
  })
  expect(html).toContain('token keyword')
  expect(html).toContain('中文')
  expect(html).toContain('&lt;script&gt;')
  expect(html).not.toContain('<script>')
})
