import { datePickerDefaultLocale } from '../../locale/defaults/date-picker'
import { useI18n } from '../../locale/runtime'

export function useDateFieldLocale() {
  const { t } = useI18n(datePickerDefaultLocale)
  return {
    placeholder: (range: boolean, type = 'date') =>
      t('datePicker.' + (range ? 'rangePlaceholder.' : 'placeholder.') + type),
    nextDay: () => t('datePicker.nextDay'),
  }
}
