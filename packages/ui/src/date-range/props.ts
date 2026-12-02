import type { PropType } from 'vue'
import { fieldPresentationProps } from '../_components/field-presentation/props'
import { openTriggerTargetProp } from '../_components/picker-field/open-trigger'
import { rangeInputAttrsProp } from '../_components/picker-field/props'
import { popupContainerProp, type PopupContainer } from '../_utils/popup-container'
import { dateRangeValueProps } from '../date/core-props'
import { dateNowProps } from '../date/date-current'
import { datePanelProps } from '../date/panel-props'
import type { DateTimePickerOptions } from '../date/time-picker-options'
import { fieldDecoratorProps, fieldLoadingProps } from '../field-decorator/props'

export const dateRangeProps = {
  ...fieldLoadingProps,
  inputAttrs: rangeInputAttrsProp,
  openTriggerTarget: openTriggerTargetProp,
  ...fieldPresentationProps,
  ...datePanelProps,
  ...dateRangeValueProps,
  ...dateNowProps,
  exchangeTime: { type: Boolean, default: undefined },
  rangeGrouping: { type: String as PropType<'endpoint' | 'part'>, default: 'part' as const },

  open: { type: Boolean, default: undefined },
  defaultOpen: Boolean,
  disableConfirm: Boolean,
  popupContainer: popupContainerProp,
  popupProps: {
    type: Object as PropType<Record<string, unknown> & { popupContainer?: PopupContainer }>,
    default: () => ({}),
  },
  timePickerProps: {
    type: Object as PropType<DateTimePickerOptions>,
    default: () => ({}),
  },
  inputEditable: { type: Boolean, default: true },
  disabled: {
    type: [Boolean, Array] as PropType<boolean | boolean[]>,
    default: undefined,
  },
  readonly: { type: Boolean, default: undefined },
  error: { type: Boolean, default: undefined },
  clearable: { type: Boolean, default: true },
  placeholder: [String, Array] as PropType<string | string[]>,
  separator: { type: String, default: ' ~ ' },
  size: fieldDecoratorProps.size,
  variant: { ...fieldDecoratorProps.variant, default: 'outline' },
  hint: fieldDecoratorProps.hint,
  line: fieldDecoratorProps.line,
  textColor: fieldDecoratorProps.textColor,
  focusColor: fieldDecoratorProps.focusColor,
  blurColor: fieldDecoratorProps.blurColor,
}
export type DateRangeProps = import('../_utils/public-props').CompatiblePublicProps<typeof dateRangeProps>
export type DateRangeType = NonNullable<DateRangeProps['type']>
