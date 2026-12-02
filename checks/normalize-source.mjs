import { createRequire } from 'node:module'
import { isImportDeclaration, isStringLiteral } from 'typescript/ast'
import { API } from 'typescript/sync'
import { normalizeBoundImports } from './normalize-bound-imports.mjs'

const require = createRequire(new URL('../packages/ui/package.json', import.meta.url))
const { parsers } = require('prettier/plugins/typescript')
const prettier = require('prettier')

const api = new API()

/** Map only the known platform-specific empty-value import, never literals. */
export function normalizeSelectionEmptyValueImports(source, vue = false) {
  if (vue) {
    return source.replace(
      /(<script\b[^>]*>)([\s\S]*?)(<\/script>)/g,
      (_, start, script, end) => start + normalizeSelectionEmptyValueImports(script) + end,
    )
  }
  using parsed = api.createSourceFile('source.tsx', source)
  const file = parsed.sourceFile
  const replacements = []
  for (const node of file.statements) {
    if (!isImportDeclaration(node) || !isStringLiteral(node.moduleSpecifier)) continue
    const specifier = node.moduleSpecifier
    const mapped = specifier.text.replace(/^((?:\.\.\/)+)_utils\/empty-value$/, '$1utils/empty-value')
    if (mapped !== specifier.text)
      replacements.push({ start: specifier.getStart(file) + 1, end: specifier.end - 1, mapped })
  }
  for (const { start, end, mapped } of replacements.reverse())
    source = source.slice(0, start) + mapped + source.slice(end)
  return source
}

// Normalize branch braces on Prettier's syntax tree, before it attaches comments.
const comparisonParser = {
  ...parsers.typescript,
  async parse(source, options) {
    const tree = await parsers.typescript.parse(source, options)
    tree.comments = []
    function wrapBranch(node, key) {
      const branch = node[key]
      if (branch && branch.type !== 'BlockStatement') {
        node[key] = { type: 'BlockStatement', body: [branch], range: branch.range, loc: branch.loc }
      }
    }
    function visit(node) {
      if (!node || typeof node.type !== 'string') return
      if (node.type === 'IfStatement') {
        wrapBranch(node, 'consequent')
        wrapBranch(node, 'alternate')
      } else if (
        ['ForStatement', 'ForInStatement', 'ForOfStatement', 'WhileStatement', 'DoWhileStatement'].includes(node.type)
      ) {
        wrapBranch(node, 'body')
      }
      for (const child of Object.values(node)) {
        if (Array.isArray(child)) child.forEach(visit)
        else if (child?.type) visit(child)
      }
    }
    tree.body.forEach(visit)
    return tree
  },
}

/** Canonicalize formatter-only differences; retain literals, operators and control flow. */
export async function normalizeTypeScript(source, { sortBoundImports = true } = {}) {
  const formatted = await prettier.format(source, {
    parser: 'cedar-comparison',
    plugins: [{ parsers: { 'cedar-comparison': comparisonParser } }],
    singleQuote: true,
    semi: false,
    printWidth: 100,
    objectWrap: 'collapse',
  })
  return sortBoundImports ? normalizeBoundImports(formatted) : formatted
}

/** Canonicalize Less formatting while preserving selectors, values and quoted content. */
export async function normalizeLessSource(source) {
  return await prettier.format(source, { parser: 'less', singleQuote: true, printWidth: 100 })
}

export async function normalizeVueSource(source) {
  return normalizeBoundImports(
    await prettier.format(source, {
      parser: 'vue',
      singleQuote: true,
      semi: false,
      printWidth: 100,
      objectWrap: 'collapse',
    }),
  )
}

/** Canonicalize SFC script syntax while retaining the formatted template. */
export async function normalizeVueSyntaxSource(source, options = {}) {
  const formatted = await prettier.format(source, {
    parser: 'vue',
    singleQuote: true,
    semi: false,
    printWidth: 100,
    objectWrap: 'collapse',
  })
  const pattern = /(<script\b[^>]*>)([\s\S]*?)(<\/script>)/g
  const matches = [...formatted.matchAll(pattern)]
  let result = formatted
  for (const match of matches.reverse()) {
    const script = await normalizeTypeScript(match[2], options)
    result = result.slice(0, match.index) + match[1] + script + match[3] + result.slice(match.index + match[0].length)
  }
  return result
}
