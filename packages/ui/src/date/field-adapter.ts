import { h } from 'vue'
import type { FieldPresentationAdapter } from '../_components/field-presentation/with-field-presentation'
import { isDateSelectionValid } from './date-rules'
import { dateEventPayload, formatDateValue } from './date-value'
import DatePanel from './DatePanel.vue'
import { dateFieldPanelOptions } from './field-panel-options'
import { useDateFieldLocale } from './presentation/use-field-locale'

export function dateFieldAdapter(range: boolean): FieldPresentationAdapter {
  return {
    methods: ['focus', 'blur'],
    setup: () => useDateFieldLocale(),
    placeholder: (props, locale) => {
      const fallback = locale?.placeholder?.(range, props.type)
      return Array.isArray(fallback) ? fallback[0] : fallback
    },
    text: (value, props) =>
      (Array.isArray(value) ? value : [value])
        .map((part) => formatDateValue(part, props))
        .filter(Boolean)
        .join(props.separator ?? (range ? ' ~ ' : ', ')),
    valid: (value, props) => isDateSelectionValid(value, props, range, props.multiple),
    changeArgs: (value, props) => {
      const payload = dateEventPayload(value, props)
      return [value, payload.dates, payload.texts]
    },
    editor: ({ value, props, update, emit, slots, disabled, readonly }) =>
      h(
        DatePanel,
        {
          options: {
            ...dateFieldPanelOptions(props as any, range),
            modelValue: value,
            defaultValue: undefined,
            disableConfirm: true,
            disabled: disabled ? true : props.disabled,
            readonly,
          },
          range,
          onSelect: (next: any, dates: any, texts: any) => {
            update(next)
            emit('select', next, dates, texts)
          },
          'onUpdate:pickerValue': (next: any) => emit('update:pickerValue', next),
          onPickerValueChange: (...args: any[]) => emit('picker-value-change', ...args),
          onSelectShortcut: (next: any) => emit('select-shortcut', next),
        },
        Object.fromEntries(Object.entries(slots).filter(([key]) => !['actions', 'read', 'default'].includes(key))),
      ),
  }
}
