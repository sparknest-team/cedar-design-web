import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import less from 'less'
import { expect, test } from 'vitest'

test('Trigger arrow clears inner borders per placement side and clamps tip radius', async () => {
  const entry = resolve(import.meta.dirname, '../style/index.less')
  const { css } = await less.render(readFileSync(entry, 'utf8'), {
    filename: entry,
    javascriptEnabled: true,
  })

  expect(css).toContain(".c-trigger__popup[trigger-placement^='top'] .c-trigger__arrow")
  expect(css).toMatch(
    /\.c-trigger__popup\.c-trigger--placement-top-end \.c-trigger__arrow\s*\{\s*border-top:\s*none;\s*border-left:\s*none;\s*border-radius:\s*0 0 min\(var\(--c-trigger-arrow-border-radius\), calc\(var\(--c-trigger-arrow-size\) \* 0\.25\)\) 0;\s*\}/,
  )
  expect(css).toMatch(
    /\.c-trigger__popup\.c-trigger--placement-bottom-end \.c-trigger__arrow\s*\{\s*border-right:\s*none;\s*border-bottom:\s*none;\s*border-radius:\s*min\(var\(--c-trigger-arrow-border-radius\), calc\(var\(--c-trigger-arrow-size\) \* 0\.25\)\) 0 0 0;\s*\}/,
  )
  expect(css).toMatch(
    /\.c-trigger__popup\.c-trigger--placement-left-end \.c-trigger__arrow\s*\{\s*border-bottom:\s*none;\s*border-left:\s*none;\s*border-radius:\s*0 min\(var\(--c-trigger-arrow-border-radius\), calc\(var\(--c-trigger-arrow-size\) \* 0\.25\)\) 0 0;\s*\}/,
  )
  expect(css).toMatch(
    /\.c-trigger__popup\.c-trigger--placement-right-end \.c-trigger__arrow\s*\{\s*border-top:\s*none;\s*border-right:\s*none;\s*border-radius:\s*0 0 0 min\(var\(--c-trigger-arrow-border-radius\), calc\(var\(--c-trigger-arrow-size\) \* 0\.25\)\);\s*\}/,
  )
})
