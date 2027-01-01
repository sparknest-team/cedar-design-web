import { computed } from 'vue'
import { searchDefaultLocale } from '../locale/defaults/controls'
import { useI18n } from '../locale/runtime'

/** Read the existing global locale / ConfigProvider; no component-local dictionary. */
export function useSearchLocale() {
  const { t } = useI18n(searchDefaultLocale)
  return {
    searchText: computed(() => t('search.search')),
    cancelText: computed(() => t('search.cancel')),
    historyText: computed(() => t('search.history')),
  }
}
