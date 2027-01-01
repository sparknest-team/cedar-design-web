import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

// Check the built entry in Node itself: a bundler can hide unresolved ESM subpaths.
const packageRoot = resolve(process.argv[2] ?? 'packages/ui')
const entry = await import(pathToFileURL(resolve(packageRoot, 'es/index.js')).href)
assert.equal(entry.cedarEnUS.locale, 'en-US')
assert.equal(entry.cedarZhCN.locale, 'zh-CN')
assert.equal(entry.cedarZhTW.locale, 'zh-TW')
assert.equal(entry.cedarZhHK.locale, 'zh-HK')
assert.equal(entry.cedarJaJP.locale, 'ja-JP')
assert.equal(entry.cedarFaIR.locale, 'fa-IR')
assert.equal(entry.cedarEnUS.scheduler.title, 'Task schedule')
assert.equal(entry.cedarZhCN.scheduler.title, '任务日程')
assert.ok(entry.Date)

const esEn = await import(pathToFileURL(resolve(packageRoot, 'es/locale/lang/en-us.js')).href)
const esZh = await import(pathToFileURL(resolve(packageRoot, 'es/locale/lang/zh-cn.js')).href)
assert.equal(esEn.default.locale, 'en-US')
assert.equal(esEn.cedarEnUS.locale, 'en-US')
assert.equal(esZh.default.locale, 'zh-CN')
assert.equal(esZh.cedarZhCN.locale, 'zh-CN')
console.log('Cedar native ESM entry verified')

const require = createRequire(resolve(packageRoot, 'package.json'))
const cjs = require('./lib/index.cjs')
assert.ok(cjs.Input)
const cjsEn = require('./lib/locale/lang/en-us.cjs')
const cjsZh = require('./lib/locale/lang/zh-cn.cjs')
assert.equal(cjsEn.default.locale, 'en-US')
assert.equal(cjsEn.cedarEnUS.locale, 'en-US')
assert.equal(cjsZh.default.locale, 'zh-CN')
assert.equal(cjsZh.cedarZhCN.locale, 'zh-CN')

const { reactive } = require('vue')
const { cloneDeep, isEqual } = require('./lib/_utils/model-snapshot.cjs')
const model = reactive({ selected: new Map([['date', new Date(123)]]), tags: new Set(['one']) })
const snapshot = cloneDeep(model)
assert.equal(snapshot.selected.get('date').getTime(), 123)
assert.deepEqual([...snapshot.tags], ['one'])
assert.ok(isEqual(model, snapshot))
