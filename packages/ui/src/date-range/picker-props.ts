import type { PropType } from 'vue'
import { dateRangeValueProps, dateRuleProps } from '../date/core-props'
import { dateNowProps, dateRangeInteractionProps } from '../date/date-current'
import { datePanelProps } from '../date/panel-props'

export const props = {
  ...datePanelProps,
  ...dateNowProps,
  ...dateRangeInteractionProps,
  ...dateRangeValueProps,
  rangeGrouping: { type: String as PropType<'endpoint' | 'part'>, default: 'part' as const },
  disabled: { type: [Boolean, Array] as PropType<boolean | boolean[]>, default: false },
}
export type DateRangePickerProps = import('../_utils/public-props').CompatiblePublicProps<typeof props>
export type DateRangePickerType = NonNullable<DateRangePickerProps['type']>
export type DateRangePickerOptions = Omit<
  DateRangePickerProps,
  | keyof typeof dateRuleProps
  | 'modelValue'
  | 'defaultValue'
  | 'disabled'
  | 'readonly'
  | 'rangeGrouping'
  | 'showNowButton'
>
