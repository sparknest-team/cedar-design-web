import { infiniteScrollDefaultLocale } from '../locale/defaults/controls'
import { useI18n } from '../locale/runtime'

export type InfiniteScrollLocaleKey = 'loading' | 'error' | 'finished'

export function useInfiniteScrollLocale() {
  const { t } = useI18n(infiniteScrollDefaultLocale)
  return (key: InfiniteScrollLocaleKey) => t(`infiniteScroll.${key}`)
}
