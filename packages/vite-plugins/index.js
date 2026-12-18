import { cpSync, existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import ejs from 'ejs'
import hljs from 'highlight.js'
import MarkdownIt from 'markdown-it'

export function markdown({ allowHtml = false } = {}) {
  const renderer = new MarkdownIt({
    html: allowHtml,
    highlight(code, language) {
      return hljs.getLanguage(language) ? hljs.highlight(code, { language, ignoreIllegals: true }).value : ''
    },
  })
  return {
    name: 'Cedar-markdown',
    enforce: 'pre',
    transform(source, id) {
      if (!id.endsWith('.md')) return
      return { code: 'export default ' + JSON.stringify(renderer.render(source)) + ';', map: null }
    },
  }
}

export function html({ data = {} } = {}) {
  return {
    name: 'Cedar-html',
    transformIndexHtml: { order: 'pre', handler: (source) => ejs.render(source, data) },
  }
}

export function inlineCss({ cssFile, jsFile, onEnd }) {
  return {
    name: 'Cedar-inline-css',
    apply: 'build',
    writeBundle() {
      if (!existsSync(cssFile) || !existsSync(jsFile)) {
        this.error('Cannot inline CSS: missing ' + (!existsSync(cssFile) ? cssFile : jsFile))
      }
      const css = JSON.stringify(readFileSync(cssFile, 'utf8'))
      const code = readFileSync(jsFile, 'utf8')
      writeFileSync(
        jsFile,
        code +
          '\n;(() => { if (typeof document === "undefined") return; const style = document.createElement("style"); style.textContent = ' +
          css +
          '; document.head.append(style); })();\n',
      )
      unlinkSync(cssFile)
      onEnd?.()
    },
  }
}

export function copy({ paths }) {
  return {
    name: 'Cedar-copy',
    buildStart() {
      for (const { from, to, type } of paths) {
        mkdirSync(dirname(to), { recursive: true })
        cpSync(from, to, { recursive: type === 'folder' })
        this.addWatchFile(from)
      }
    },
  }
}
