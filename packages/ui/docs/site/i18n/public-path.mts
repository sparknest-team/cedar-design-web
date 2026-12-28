/** Authored permalinks also identify pages in versioned MCP snapshots. */
export function publicPath(path: string): string {
  if (path.startsWith('/en/')) return '/en-US/' + path.slice(4)
  if (path === '/' || /^\/(components|guide|themes|changelog|showcase|practices|examples|src)(?:\/|$)/.test(path))
    return '/zh-CN' + path
  return path
}
