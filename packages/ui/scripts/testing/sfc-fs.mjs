import { existsSync, readFileSync, realpathSync } from 'node:fs'

// `@vue/compiler-sfc` 解析 `defineProps<ImportedType>()` / `defineEmits<ImportedType>()`
// 这类导入类型时需要读文件。它的默认实现是 `typescript.sys`（见 compiler-sfc 的
// resolveFS()），本仓库已不再为 compiler-sfc 单独安装 TypeScript，因此改为直接把
// Node 的 fs 通过 `vue({ script: { fs } })` 传进去 —— 这属于 compiler-sfc 的官方
// 扩展点（`ctx.options.fs` 优先级高于 `ts.sys`），行为等价且不需要 TypeScript。
export const sfcFs = {
  fileExists(file) {
    return existsSync(file)
  },
  readFile(file) {
    try {
      return readFileSync(file, 'utf-8')
    } catch {
      return undefined
    }
  },
  realpath(file) {
    try {
      return realpathSync(file)
    } catch {
      return file
    }
  },
}
