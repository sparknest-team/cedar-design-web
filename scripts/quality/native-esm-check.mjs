import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

// Check the built entry in Node itself: a bundler can hide unresolved ESM subpaths.
const packageRoot = resolve(process.argv[2] ?? 'packages/ui')
const entry = await import(pathToFileURL(resolve(packageRoot, 'es/index.js')).href)
assert.equal(entry.cedarEnUS.locale, 'en-US')
assert.equal(entry.cedarZhCN.locale, 'zh-CN')
assert.ok(entry.Date)
console.log('Cedar native ESM entry verified')

const require = createRequire(resolve(packageRoot, 'package.json'))
const cjs = require('./lib/index.cjs')
assert.ok(cjs.Input)
const { reactive } = require('vue')
const { cloneDeep, isEqual } = require('./lib/_utils/model-snapshot.cjs')
const model = reactive({ selected: new Map([['date', new Date(123)]]), tags: new Set(['one']) })
const snapshot = cloneDeep(model)
assert.equal(snapshot.selected.get('date').getTime(), 123)
assert.deepEqual([...snapshot.tags], ['one'])
assert.ok(isEqual(model, snapshot))
