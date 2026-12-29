import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('../../', import.meta.url)))

const topics = [
  {
    id: 'utilities',
    zh: 'packages/ui/src/style/utilities/README.md',
    en: 'packages/ui/src/style/utilities/README.en-US.md',
    minTablesEn: 1,
  },
  {
    id: 'color',
    zh: 'packages/ui/src/style/color/README.md',
    en: 'packages/ui/src/style/color/README.en-US.md',
    minTablesEn: 0,
  },
  {
    id: 'atomic-css',
    zh: 'packages/ui/src/style/atomic-css/README.md',
    en: 'packages/ui/src/style/atomic-css/README.en-US.md',
    minTablesEn: 0,
  },
  {
    id: 'atomic-usage',
    zh: 'packages/ui/src/style/atomic-usage/README.md',
    en: 'packages/ui/src/style/atomic-usage/README.en-US.md',
    minTablesEn: 11,
  },
  {
    id: 'palette',
    zh: 'packages/ui/src/style/palette/README.md',
    en: 'packages/ui/src/style/palette/README.en-US.md',
    minTablesEn: 0,
  },
  {
    id: 'typography',
    zh: 'packages/ui/src/style/typography/README.md',
    en: 'packages/ui/src/style/typography/README.en-US.md',
    minTablesEn: 0,
  },
  {
    id: 'elevation',
    zh: 'packages/ui/src/style/elevation/README.md',
    en: 'packages/ui/src/style/elevation/README.en-US.md',
    minTablesEn: 0,
  },
]

const bannedPatterns = [
  /style\/theme\/css-variables/,
  /\bc-(?:text|fill|color-border)-[1-4]\b/,
  /--c-color-(?:text|fill|border)-/,
  /c-content-primary…4/,
]

const canonicalAtomicUsageZh = [
  '### 布局 Layout',
  '### 定位 Position',
  '### 间距 Spacing',
  '### 尺寸 Size',
  '### 溢出 Overflow',
  '### 排版 Typography',
  '### 颜色 Color',
  '### 边框 Border',
  '### 圆角 Rounded',
  '### 状态与断点 Variants',
  '### 其他能力索引',
]

const canonicalAtomicUsageEn = [
  '### Layout',
  '### Position',
  '### Spacing',
  '### Size',
  '### Overflow',
  '### Typography',
  '### Color',
  '### Border',
  '### Rounded',
  '### Variants',
  '### Related Guides',
]

function countTables(markdown) {
  return (markdown.match(/^\|[-:\s|]+\|\s*$/gm) || []).length
}

for (const topic of topics) {
  const zhFile = resolve(root, topic.zh)
  const enFile = resolve(root, topic.en)
  assert.ok(existsSync(zhFile), `Missing zh-CN guide: ${topic.zh}`)
  assert.ok(existsSync(enFile), `Missing en-US guide: ${topic.en}`)

  const zh = readFileSync(zhFile, 'utf8')
  const en = readFileSync(enFile, 'utf8')

  assert.ok(!/[\u4e00-\u9fff]/.test(en), `${topic.en} must not contain Chinese characters`)
  assert.ok(countTables(en) >= topic.minTablesEn, `${topic.en} expected >= ${topic.minTablesEn} tables`)

  for (const pattern of bannedPatterns) {
    assert.ok(!pattern.test(zh), `${topic.zh} matched banned legacy pattern ${pattern}`)
    assert.ok(!pattern.test(en), `${topic.en} matched banned legacy pattern ${pattern}`)
  }

  if (topic.id === 'atomic-css') {
    for (const [label, content] of [
      [topic.zh, zh],
      [topic.en, en],
    ]) {
      assert.match(content, /virtual:uno\.css/, `${label} must document virtual:uno.css entry import`)
      assert.match(content, /unocss\/vite/, `${label} must document Vite UnoCSS plugin config`)
      assert.match(content, /tailwindVersion:\s*4/, `${label} must document Tailwind v4 preset config`)
    }
  }

  if (topic.id === 'atomic-usage') {
    assert.ok(countTables(zh) >= 11, `${topic.zh} expected >= 11 tables`)
    for (const heading of canonicalAtomicUsageZh) {
      assert.ok(zh.includes(heading), `${topic.zh} missing canonical section "${heading}"`)
    }
    for (const heading of canonicalAtomicUsageEn) {
      assert.ok(en.includes(heading), `${topic.en} missing canonical section "${heading}"`)
    }
  }
}

console.log(`Verified Cedar Vue style & atomic CSS guide parity (${topics.length} bilingual topics).`)
