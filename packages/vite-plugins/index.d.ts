import type { Plugin } from 'vite'

export function markdown(options?: { allowHtml?: boolean }): Plugin
export function html(options?: { data?: Record<string, unknown> }): Plugin
export function inlineCss(options: { cssFile: string; jsFile: string; onEnd?: () => void }): Plugin
export function copy(options: { paths: { from: string; to: string; type: 'file' | 'folder' }[] }): Plugin
