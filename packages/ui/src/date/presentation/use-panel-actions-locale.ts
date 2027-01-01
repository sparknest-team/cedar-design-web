import { computed } from 'vue'
import { datePickerDefaultLocale } from '../../locale/defaults/date-picker'
import { useI18n } from '../../locale/runtime'

export function usePanelActionsLocale() {
  const { t } = useI18n(datePickerDefaultLocale)
  return {
    nowText: computed(() => t('datePicker.now')),
    confirmText: computed(() => t('datePicker.confirmButtonText')),
  }
}
