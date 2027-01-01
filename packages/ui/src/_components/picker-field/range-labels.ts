import { computed } from 'vue'
import { datePickerDefaultLocale } from '../../locale/defaults/date-picker'
import { fieldPresentationDefaultLocale } from '../../locale/defaults/field-presentation'
import { useI18n } from '../../locale/runtime'

const pickerRangeDefaultLocale = {
  ...fieldPresentationDefaultLocale,
  ...datePickerDefaultLocale,
}

export function usePickerRangeLabels(kind: () => 'date' | 'time') {
  const { i18nMessage } = useI18n(pickerRangeDefaultLocale)
  return computed(() => {
    const legacy =
      i18nMessage.value.datePicker?.rangePlaceholder?.[kind()] ??
      datePickerDefaultLocale.datePicker.rangePlaceholder[kind()]
    return [
      i18nMessage.value.fieldPresentation?.rangeStart ?? legacy[0],
      i18nMessage.value.fieldPresentation?.rangeEnd ?? legacy[1],
    ]
  })
}
