import type { CedarLang } from '../types'

export const paginationDefaultLocale: Pick<CedarLang, 'pagination'> = {
  pagination: {
    navigation: '分页',
    previous: '上一页',
    next: '下一页',
    goto: '前往',
    page: '页',
    countPerPage: '条/页',
    total: '共 {0} 条',
  },
}
