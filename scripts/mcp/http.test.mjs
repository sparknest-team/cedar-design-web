import assert from 'node:assert/strict'
import { once } from 'node:events'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { gzipSync } from 'node:zlib'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'
import { createHttpApp } from './http.mjs'
import { buildSnapshot } from './snapshots.mjs'

test('one HTTP endpoint serves exact versions, both languages, and newly published snapshots', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'cedar-http-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const source = join(root, 'src')
  const demo = join(source, 'shared', '__demos__')
  await mkdir(demo, { recursive: true })
  await mkdir(join(source, 'select'))
  const src = '../shared/__demos__/demo.vue'
  const practices = join(root, 'docs', 'practices')
  await mkdir(join(practices, '__demos__'), { recursive: true })
  await writeFile(
    join(practices, 'form.md'),
    '---\npermalink: /practices/form/\ntitle: 分步表单\n---\n# Form\n\n恢复草稿。\n\n<demo src="./__demos__/draft.vue"></demo>',
  )
  async function publish(version) {
    await writeFile(join(practices, '__demos__', 'draft.vue'), '<template>' + version + '</template>')
    await writeFile(join(demo, 'demo.vue'), version)
    for (const [lang, file, prefix] of [
      ['zh-CN', 'README.md', ''],
      ['en-US', 'README.en-US.md', '/en'],
    ]) {
      await writeFile(
        join(source, 'select', file),
        `---\npermalink: ${prefix}/components/select/\n---\n# Select\n${lang} ${version}\n<demo src="${src}"></demo>`,
      )
    }
    await writeFile(join(root, version + '.json.gz'), await buildSnapshot(source, version))
  }
  await publish('1.0.0')
  const listener = createHttpApp(root).listen(0, '127.0.0.1')
  await once(listener, 'listening')
  t.after(() => new Promise((resolve) => listener.close(resolve)))
  const client = new Client({ name: 'http-test', version: '1.0.0' })
  const url = new URL(`http://127.0.0.1:${listener.address().port}/vue/mcp`)
  for (const path of ['/mcp', '/react/mcp']) {
    assert.equal((await fetch(new URL(path, url), { method: 'POST' })).status, 404)
  }
  await client.connect(new StreamableHTTPClientTransport(url))
  t.after(() => client.close())
  const call = (name, args) => client.callTool({ name, arguments: args })
  assert.equal((await call('list_versions', {})).content[0].text, '1.0.0')
  await publish('1.1.0')
  assert.deepEqual((await call('list_versions', {})).content[0].text.split('\n'), ['1.1.0', '1.0.0'])
  for (const version of ['1.1.0', '1.0.0']) {
    const practice = await call('get_practice', { version, practice: 'form' })
    assert.ok(practice.content.some((block) => block.text.endsWith('<template>' + version + '</template>')))
    assert.equal((await call('search_practices', { version, locale: 'en-US' })).isError, true)
    for (const locale of ['zh-CN', 'en-US']) {
      const args = { version, locale, component: 'select' }
      assert.ok((await call('get_component', args)).content[0].text.includes(locale + ' ' + version))
      assert.equal((await call('get_demo', { ...args, src })).content[0].text, version)
    }
  }
  await writeFile(
    join(root, '0.9.0.json.gz'),
    gzipSync(
      JSON.stringify({
        format: 1,
        version: '0.9.0',
        languages: { 'zh-CN': [{ id: 'select', markdown: 'old API' }], 'en-US': [] },
      }),
    ),
  )
  assert.equal((await call('get_component', { version: '0.9.0', component: 'select' })).content[0].text, 'old API')
  assert.match((await call('search_practices', { version: '0.9.0' })).content[0].text, /predates/)
  const theme = JSON.parse(
    (await call('generate_theme_from_seed', { primary: '#eaff68', radius: 'pill' })).content[0].text,
  )
  assert.equal(theme['--c-sys-color-action-primary'], '#eaff68')
  assert.equal((await call('get_component', { component: 'select', version: '9.9.9' })).isError, true)
  assert.equal((await call('get_component', { component: 'select', version: '../src' })).isError, true)
  assert.equal((await fetch(url, { method: 'POST', headers: { origin: 'https://unrelated.example' } })).status, 403)
  for (const origin of ['https://cedar.show', 'https://www.cedar.show']) {
    const response = await fetch(url, {
      method: 'POST',
      headers: { origin, 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
    })
    assert.equal(response.status, 200)
    assert.equal((await response.json()).result.tools.length, 7)
  }
})
