import assert from 'node:assert/strict'
import { getChildren, isComputedPropertyName, isStringLiteral, isTypeLiteralNode } from 'typescript/ast'
import { isPropertySignatureDeclaration } from 'typescript/ast/is'
import { getLeadingCommentRanges, getTrailingCommentRanges } from 'typescript/ast/scanner'
import { API } from 'typescript/sync'

const api = new API()

export function withoutTableSourceComments(tree) {
  const { text } = tree
  const comments = new Map()
  function visit(node) {
    for (const range of getLeadingCommentRanges(text, node.pos) ?? []) comments.set(range.pos, range.end)
    for (const range of getTrailingCommentRanges(text, node.end) ?? []) comments.set(range.pos, range.end)
    getChildren(node, tree).forEach(visit)
  }
  visit(tree)
  let result = ''
  let start = 0
  for (const [pos, end] of [...comments].sort(([a], [b]) => a - b)) {
    if (pos < start) continue
    result += text.slice(start, pos) + text.slice(pos, end).replace(/[^\r\n\u2028\u2029]/g, ' ')
    start = end
  }
  return result + text.slice(start)
}

// TS inference can reorder properties of default-prop type literals when code
// moves between files. Only normalize unordered property signatures: overloads,
// tuples, unions, optionality, readonly flags and every type remain untouched.
export function canonicalTableDeclaration(source) {
  using input = api.createSourceFile('table.d.ts', source)
  const text = withoutTableSourceComments(input.sourceFile)
  using parsed = api.createSourceFile('table.d.ts', text)
  const tree = parsed.sourceFile
  const edits = []

  function visit(node) {
    const firstEdit = edits.length
    getChildren(node, tree).forEach(visit)
    if (
      !isTypeLiteralNode(node) ||
      !node.members.every((member) => isPropertySignatureDeclaration(member) && !isComputedPropertyName(member.name))
    )
      return

    const members = node.members.map((member) => ({ member, name: member.name.getText(tree) }))
    if (new Set(members.map(({ name }) => name)).size !== members.length) return
    const sorted = [...members].sort((a, b) => a.name.localeCompare(b.name))
    if (sorted.every((item, index) => item === members[index])) return

    const nested = edits.splice(firstEdit)
    const replacement = sorted
      .map(({ member }) => {
        const start = member.getStart(tree)
        let value = text.slice(start, member.end)
        for (const edit of [...nested].reverse()) {
          if (edit.start >= start && edit.end <= member.end)
            value = value.slice(0, edit.start - start) + edit.text + value.slice(edit.end - start)
        }
        // Move separators with the member, adding one when the original last member had none.
        return /[;,]$/.test(value) ? value : value + ';'
      })
      .join('\n')
    edits.push({ start: node.members[0].getStart(tree), end: node.members.at(-1).end, text: replacement })
  }

  visit(tree)
  let normalized = text
  for (const edit of edits.reverse())
    normalized = normalized.slice(0, edit.start) + edit.text + normalized.slice(edit.end)
  using output = api.createSourceFile('table.d.ts', normalized)
  const printed = api.printer.printFile(output.sourceFile)
  using formatted = api.createSourceFile('table.d.ts', printed)

  // The native printer can re-escape string literals. Keep their source spelling
  // so declaration comparisons use the same bytes as the captured baseline.
  function stringLiterals(file) {
    const literals = []
    function collect(node) {
      if (isStringLiteral(node)) literals.push(node)
      else getChildren(node, file).forEach(collect)
    }
    collect(file)
    return literals
  }
  const originals = stringLiterals(output.sourceFile)
  const formattedLiterals = stringLiterals(formatted.sourceFile)
  assert.equal(formattedLiterals.length, originals.length)
  let result = printed
  for (let i = formattedLiterals.length - 1; i >= 0; i--) {
    const literal = formattedLiterals[i]
    assert.equal(literal.text, originals[i].text)
    const raw = originals[i].getText(output.sourceFile)
    if (raw !== literal.getText(formatted.sourceFile))
      result = result.slice(0, literal.getStart(formatted.sourceFile)) + raw + result.slice(literal.end)
  }
  return result
}

/** Compare captured release consumers, never silently refresh the reference. */
export function assertTableLayoutContract(current, previous) {
  assert.equal(
    current.report.compatibilityScope ?? 'layout',
    previous.report.compatibilityScope ?? 'layout',
    'Compatibility comparison scopes must match',
  )
  assert.deepEqual(
    current.report.environment,
    previous.report.environment,
    'Baseline comparisons require identical tools and lockfile',
  )
  assert.equal(
    current.report.contextSha256,
    previous.report.contextSha256,
    'Non-layout source context changed; rebuild the original layout in the same context before comparing',
  )
  assert.deepEqual(current.runtime, previous.runtime, 'Existing runtime API or SSR markup changed')
  for (const [file, value] of Object.entries(previous.declarations)) {
    const next = current.declarations[file]
    assert.ok(next, `Existing declaration changed: ${file}`)
    if (next.sha256 !== value.sha256) {
      assert.ok(
        typeof next.text === 'string' && typeof value.text === 'string',
        `Existing declaration changed: ${file}`,
      )
      assert.equal(
        canonicalTableDeclaration(next.text),
        canonicalTableDeclaration(value.text),
        `Existing declaration changed: ${file}`,
      )
    }
  }
  for (const [name, old] of Object.entries(previous.report.bundles)) {
    for (const kind of ['js', 'css']) {
      // A measured refactor budget, not a target reduction for the full entry.
      const limit = kind === 'css' ? old[kind].gzip : Math.ceil(old[kind].gzip * 1.01)
      assert.ok(
        current.report.bundles[name][kind].gzip <= limit,
        `${name} ${kind} exceeds measured baseline budget: ${current.report.bundles[name][kind].gzip} > ${limit}`,
      )
      if (kind === 'css') assert.deepEqual(current.report.bundles[name].css, old.css, `${name} CSS changed`)
    }
  }
}
