import { computed } from 'vue'
import { commonDefaultLocale } from '../locale/defaults/common'
import { useI18n } from '../locale/runtime'

export { IconClose } from '@cedar-design/icons-vue/icon-close'
export { IconInfoCircleFill } from '@cedar-design/icons-vue/icon-info-circle-fill'
export { IconCheckCircleFill } from '@cedar-design/icons-vue/icon-check-circle-fill'
export { IconExclamationCircleFill } from '@cedar-design/icons-vue/icon-exclamation-circle-fill'
export { IconCloseCircleFill } from '@cedar-design/icons-vue/icon-close-circle-fill'
export const transitionName = 'c-alert-leave'

export function useAlertLocale() {
  const { t } = useI18n(commonDefaultLocale)
  return computed(() => t('common.close'))
}
