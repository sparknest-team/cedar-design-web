import type { CedarLang } from '../types'

export const fieldPresentationDefaultLocale: Required<Pick<CedarLang, 'fieldPresentation'>> = {
  fieldPresentation: {
    rangeStart: '开始',
    rangeEnd: '结束',
    clickEdit: '单击编辑',
    doubleClickEdit: '双击编辑',
    selectionCount: '已选 {count} 个',
    selectionRemove: '移除',
    selectionBack: '返回可选项',
    selectionEmpty: '暂无已选项',
    edit: '编辑',
    close: '关闭',
    search: '搜索选项',
    selected: '已选择',
    limit: '最多选择',
  },
}
