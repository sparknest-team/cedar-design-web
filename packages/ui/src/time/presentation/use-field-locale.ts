import { datePickerDefaultLocale } from '../../locale/defaults/date-picker'
import { useI18n } from '../../locale/runtime'

export function useTimeFieldLocale() {
  const { t } = useI18n(datePickerDefaultLocale)
  return {
    placeholder: (range: boolean) => t('datePicker.' + (range ? 'rangePlaceholder.' : 'placeholder.') + 'time'),
    nextDay: () => t('datePicker.nextDay'),
  }
}
