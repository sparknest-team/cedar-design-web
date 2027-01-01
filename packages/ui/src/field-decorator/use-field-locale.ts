import { computed } from 'vue'
import { commonDefaultLocale } from '../locale/defaults/common'
import { useI18n } from '../locale/runtime'

// Field controls use the application's global / ConfigProvider locale.
export const useFieldLocale = () => useI18n(commonDefaultLocale)

export function useFieldClearLabel() {
  const { t } = useFieldLocale()
  return computed(() => t('common.clear'))
}
