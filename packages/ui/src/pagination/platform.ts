import { computed } from 'vue'
import { paginationDefaultLocale } from '../locale/defaults/pagination'
import { useI18n } from '../locale/runtime'

export { IconLeft as IconPrevious } from '@cedar-design/icons-vue/icon-left'
export { IconRight as IconNext } from '@cedar-design/icons-vue/icon-right'
export { IconMore } from '@cedar-design/icons-vue/icon-more'

export function usePaginationLocale() {
  const { t } = useI18n(paginationDefaultLocale)
  return computed(() => ({
    navigation: t('pagination.navigation'),
    previous: t('pagination.previous'),
    next: t('pagination.next'),
    goto: t('pagination.goto'),
    perPage: t('pagination.countPerPage'),
    total: (n: number) => t('pagination.total', n),
    count: (n: number) => `${n} ${t('pagination.countPerPage')}`,
    page: (n: number) => `${t('pagination.goto')} ${n}`,
  }))
}
