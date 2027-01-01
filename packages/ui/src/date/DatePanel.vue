<template>
  <div
    :class="
      classes(
        n('layout'),
        n(`layout--${options.shortcutsPosition ?? 'bottom'}`),
        [Boolean(hostActions), n('layout--embedded')],
        [!hostActions, n('layout--standalone')],
        [isRange, n('layout--range')],
        [isRange && options.rangeGrouping === 'endpoint', n('layout--endpoint')],
        [options.showTime, n('layout--time')],
        [String(options.type) === 'week', n('layout--week')],
        ['presentation' in options && options.presentation === 'calendarClock', n('layout--clock')],
        [
          Boolean(options.shortcuts?.length) && (options.shortcutsPosition ?? 'bottom') !== 'bottom',
          n('layout--side-shortcuts'),
        ],
      )
    "
  >
    <DateShortcuts
      v-if="shortcutProps.shortcuts.length && shortcutProps.position !== 'bottom'"
      v-bind="shortcutProps"
      @choose="tools.choose"
      @preview="tools.preview"
    />
    <div :class="n('main')">
      <DatePanelContent
        v-bind="$attrs"
        :options="options"
        :order-error="orderError"
        :range="isRange"
        :value="tools.displayValue.value"
        :picker-value="tools.pickerValue.value"
        :can-confirm="selection.canConfirm.value"
        @navigate="tools.navigate"
        @select="select"
        @confirm="selection.commit()"
      >
        <template v-for="name in forwardedSlots" #[name]="scope"><slot :name="name" v-bind="scope || {}" /></template>
        <template v-if="summaryShortcuts" #summary-shortcuts>
          <DateShortcuts v-bind="shortcutProps" @choose="tools.choose" @preview="tools.preview" />
        </template>
      </DatePanelContent>
      <DateShortcuts
        v-if="bottomShortcuts && !summaryShortcuts"
        v-bind="shortcutProps"
        @choose="tools.choose"
        @preview="tools.preview"
      />
      <DatePanelActions
        v-if="!hostActions"
        :show-now="showNow"
        :show-confirm="options.disableConfirm === false"
        :now-disabled="nowDisabled"
        :can-confirm="selection.canConfirm.value"
        @select-now="selectNow"
        @confirm="selection.commit()"
      >
        <template v-if="$slots.actions" #default="scope"><slot name="actions" v-bind="scope" /></template>
      </DatePanelActions>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, h, inject, onBeforeUnmount, provide, useSlots, type PropType } from 'vue'
import { editorAuxiliaryActions } from '../_components/field-presentation/editor-actions'
import { provideRangePanel } from '../_components/picker-field/range-field-context'
import { useFieldValue } from '../_components/picker-field/use-field-value'
import { resolveEmptyValue } from '../_utils/empty-value'
import { createNamespace } from '../_utils/global-config'
import { datePickerDefaultLocale } from '../locale/defaults/date-picker'
import { useI18n } from '../locale/runtime'
import { currentDateValue, provideDateCurrent } from './date-current'
import { provideDateLocale, scopeDateOptions } from './date-locale'
import { dateEventPayload, parseDateValue } from './date-value'
import DatePanelActions from './DatePanelActions.vue'
import DateShortcuts from './DateShortcuts.vue'
import type { DatePanelOptions } from './panel-state'
import { simultaneousDateLayout } from './presentation/calendar-layout'
import DatePanelContent from './presentation/DatePanelContent.vue'
import { useDateLocale } from './presentation/use-date-locale'
import { useDatePanelTools } from './use-date-panel-tools'
import { useDateSelection } from './use-date-selection'

defineOptions({
  name: createNamespace('date-panel').name,
  inheritAttrs: false,
})
const props = defineProps({
  options: { type: Object as PropType<DatePanelOptions>, required: true },
  range: Boolean,
})
const emit = defineEmits([
  'update:modelValue',
  'change',
  'select',
  'confirm',
  'update:pickerValue',
  'picker-value-change',
  'select-shortcut',
])
const { n, classes } = createNamespace('date-panel')
const language = useDateLocale()
const options = computed(() => {
  const options = props.options
  const scoped = scopeDateOptions(options, language.value, options.dayStartOfWeek ?? 0)
  if (props.range || options.range) scoped.rangeGrouping = options.rangeGrouping === 'endpoint' ? 'endpoint' : 'part'
  return scoped
})
provideDateLocale(() => options.value)
const hostActions = inject(editorAuxiliaryActions, undefined)
provide(simultaneousDateLayout, !hostActions)
const slots = useSlots()
const forwardedSlots = computed(() => Object.keys(slots).filter((name) => name !== 'actions'))
provideRangePanel()
provideDateCurrent(() => options.value.showCurrent !== false)
const isRange = computed(() => props.range || Boolean(options.value.range))
const model = useFieldValue<Date | string | number | (Date | string | number | null | undefined)[] | null | undefined>({
  value: () => options.value.modelValue,
  defaultValue: () => options.value.defaultValue ?? (isRange.value || options.value.multiple ? [] : undefined),
})
const blocked = computed(() =>
  Boolean(
    options.value.readonly ||
    (Array.isArray(options.value.disabled) ? options.value.disabled.every(Boolean) : options.value.disabled),
  ),
)
const shortcutProps = computed(() => ({
  shortcuts: options.value.shortcuts ?? [],
  position: options.value.shortcutsPosition ?? 'bottom',
  blocked: blocked.value,
}))
const bottomShortcuts = computed(
  () => shortcutProps.value.position === 'bottom' && shortcutProps.value.shortcuts.length > 0,
)
const summaryShortcuts = computed(() => bottomShortcuts.value && isRange.value && options.value.showTime)
const isPeriodRange = computed(() => isRange.value && ['year', 'month', 'quarter'].includes(String(options.value.type)))
const allowReversedRangeDraft = computed(
  () =>
    options.value.rangeGrouping === 'endpoint' ||
    isPeriodRange.value ||
    Boolean(isRange.value && options.value.showTime),
)
const selection = useDateSelection({
  emptyValue: () =>
    resolveEmptyValue<Date | string | number | (Date | string | number | null | undefined)[] | null | undefined>(
      options.value,
      props.range || options.value.multiple ? [] : undefined,
    ),
  value: () => model.value.value,
  rules: () => options.value,
  range: () => isRange.value,
  allowReversedDraft: () => allowReversedRangeDraft.value,
  multiple: () => Boolean(options.value.multiple),
  blocked: () => blocked.value,
  disabledParts: () => (Array.isArray(options.value.disabled) ? options.value.disabled : []),
  onSelect: (value) => {
    const payload = dateEventPayload(value, options.value)
    emit('select', value, payload.dates, payload.texts)
  },
  onCommit: (value) => {
    model.setValue(value)
    const payload = dateEventPayload(value, options.value)
    emit('update:modelValue', value)
    emit('change', value, payload.dates, payload.texts)
  },
  onConfirm: () => {
    const value = selection.draft.value
    const payload = dateEventPayload(value, options.value)
    emit('confirm', value, payload.dates, payload.texts)
  },
})
const { t } = useI18n(datePickerDefaultLocale)
const orderError = computed(() => {
  const draft = selection.draft.value
  if (!isRange.value || !allowReversedRangeDraft.value || !Array.isArray(draft)) return ''
  const start = parseDateValue(draft[0], options.value)
  const end = parseDateValue(draft[1], options.value)
  return start && end && start.isAfter(end)
    ? t(options.value.showTime ? 'datePicker.dateTimeRangeOrderError' : 'datePicker.dateRangeOrderError')
    : ''
})
const tools = useDatePanelTools({
  options: () => options.value,
  range: () => isRange.value,
  value: () => selection.draft.value,
  blocked: () => blocked.value,
  valid: selection.valid,
  select: (value) => selection.select(value, options.value.disableConfirm !== false),
  onShortcut: (shortcut) => emit('select-shortcut', shortcut),
  onNavigate: (value) => {
    const payload = dateEventPayload(value, options.value)
    emit('update:pickerValue', value)
    emit('picker-value-change', value, payload.dates, payload.texts)
  },
})
function select(value: Date | string | number | (Date | string | number | null | undefined)[] | null | undefined) {
  tools.endPreview()
  selection.select(value, options.value.disableConfirm !== false)
}

const showNow = computed(() => !isRange.value && !options.value.multiple && options.value.showNowButton !== false)
function nowCandidate() {
  return currentDateValue(options.value)
}
function canSelectNow(candidate: ReturnType<typeof nowCandidate>) {
  if (!showNow.value || blocked.value) return false
  return selection.valid(candidate)
}
const nowDisabled = computed(() => !showNow.value || !canSelectNow(nowCandidate()))
function selectNow() {
  if (!showNow.value) return false
  const candidate = nowCandidate()
  if (!canSelectNow(candidate)) return false
  tools.endPreview()
  return selection.select(candidate, options.value.disableConfirm !== false)
}
// Render the same action component in the host footer instead of a second panel footer.
const auxiliary = () =>
  h(
    DatePanelActions,
    {
      showNow: showNow.value,
      showConfirm: false,
      nowDisabled: nowDisabled.value,
      canConfirm: selection.canConfirm.value,
      onSelectNow: selectNow,
    },
    slots.actions ? { default: slots.actions } : undefined,
  )
if (hostActions) {
  hostActions.value = auxiliary
}
onBeforeUnmount(() => {
  if (hostActions?.value === auxiliary) {
    hostActions.value = undefined
  }
})
</script>
