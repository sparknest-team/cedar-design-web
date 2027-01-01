import { computed } from 'vue'
import { commonDefaultLocale } from '../locale/defaults/common'
import { useI18n } from '../locale/runtime'

export { IconLeft as BackIcon } from '@cedar-design/icons-vue/icon-left'

export function usePageHeaderBackLabel() {
  const { i18nMessage } = useI18n(commonDefaultLocale)
  return computed(() => i18nMessage.value.common.back ?? commonDefaultLocale.common.back ?? '')
}
