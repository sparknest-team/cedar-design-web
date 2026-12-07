<template>
  <div :class="classNames">
    <PanelShortcuts v-if="showShortcuts && shortcutsPosition === 'left'" v-bind="shortcutsProps" />
    <div :class="`${prefixCls}-range-panel-wrapper`">
      <RangeEndpointSwitch
        v-if="rangeGrouping === 'endpoint'"
        :labels="[endpointLabel(0), endpointLabel(1)]"
        :active-index="activeIndex"
        :disabled="disabled"
        @activate="$emit('activate', $event)"
      >
        <template #default="{ index }">{{ summaryValue(index) || '—' }}</template>
      </RangeEndpointSwitch>
      <div v-if="!showTime || currentDateView === 'date'" :class="`${prefixCls}-range`">
        <div
          @mouseleave="$emit('range-mouse-leave')"
          :class="[`${prefixCls}-range-wrapper`, { 'c-range-calendar-with-time': showQuickTime }]"
        >
          <component
            v-for="(calendar, side) in groupedCalendars"
            :key="side"
            :is="calendar.component"
            v-bind="calendar.bindings"
            :day-start-of-week="dayStartOfWeek"
            :abbreviation="abbreviation"
          />
          <TimeColumn
            v-if="showQuickTime"
            class="c-range-quick-time"
            prefix-cls="c-timepicker"
            :ariaLabel="endpointLabel(activeIndex)"
            :list="quickTimes"
            :value="quickScrollValue"
            :visible="visible"
            @select="selectQuickTime"
          />
        </div>
      </div>
      <RangeTimeColumns
        v-else
        :active-index="activeIndex"
        :range-grouping="rangeGrouping"
        :value="value"
        :panel-options="timeBindings"
        @activate="$emit('activate', $event)"
        @select="(index, time) => $emit('time-picker-select', time, index ? 'end' : 'start')"
      />
      <div
        v-if="showTime || orderError || $slots['summary-shortcuts']"
        class="c-grouped-date-current c-grouped-date-clock"
      >
        <div v-if="orderError || $slots['summary-shortcuts']" class="c-grouped-date-feedback">
          <slot name="summary-shortcuts" />
          <p v-if="orderError" class="c-date-panel__order-error" role="alert">{{ orderError }}</p>
        </div>
        <CButton
          v-if="showTime"
          variant="tonal"
          status="primary"
          :aria-label="switchValue ? switchAction + ' ' + switchValue : switchAction"
          @click="currentDateView = currentDateView === 'date' ? 'time' : 'date'"
        >
          <template #icon> <IconClockCircle v-if="currentDateView === 'date'" /><IconCalendar v-else /> </template>
          <span>{{ switchValue || switchAction }}</span>
        </CButton>
      </div>
      <!-- footer -->
      <PanelFooter
        :prefix-cls="prefixCls"
        :show-today-btn="false"
        :show-confirm-btn="showConfirmBtn"
        :confirm-btn-disabled="confirmBtnDisabled"
        @confirm-btn-click="onConfirmBtnClick"
      >
        <template v-if="extra || $slots.extra" #extra>
          <slot v-if="$slots.extra" name="extra" />
          <RenderFunction v-else :render-func="extra!" />
        </template>
        <template v-if="showShortcuts && shortcutsPosition === 'bottom'" #btn>
          <PanelShortcuts v-bind="shortcutsProps" />
        </template>
      </PanelFooter>
    </div>
    <PanelShortcuts v-if="showShortcuts && shortcutsPosition === 'right'" v-bind="shortcutsProps" />
  </div>
</template>
<script lang="ts">
import { computed, defineComponent, PropType, reactive, ref, toRefs, watch } from 'vue'
import { IconCalendar, IconClockCircle } from '@cedar-design/icons-vue'
import type { Dayjs } from 'dayjs'
import RangeEndpointSwitch from '../../_components/picker-field/RangeEndpointSwitch.vue'
import RenderFunction, { RenderFunc } from '../../_components/render-function'
import { getDayjsValue } from '../../_utils/date'
import { createNamespace } from '../../_utils/global-config'
import { isArray, isFunction } from '../../_utils/is'
import CButton from '../../button/base'
import { useI18n } from '../../locale'
import RangeTimeColumns from '../../time/picker/RangeTimeColumns.vue'
import TimeColumn from '../../time/picker/TimeColumn.vue'
import DatePanel from './panels/date/Index.vue'
import PanelFooter from './panels/Footer.vue'
import MonthPanel from './panels/month/Index.vue'
import QuarterPanel from './panels/quarter/Index.vue'
import PanelShortcuts from './panels/Shortcuts.vue'
import WeekPanel from './panels/week/Index.vue'
import YearPanel from './panels/year/Index.vue'
import type {
  CalendarValue,
  DateRangePickerProps,
  Mode,
  RangeDisabledDate,
  RangeDisabledTime,
  ShortcutType,
  StartHeaderProps,
  WeekStart,
} from './types'
import { normalizeRangeValue } from './utils'

export default defineComponent({
  name: createNamespace('date-range-picker-panel').name,
  components: {
    CButton,
    TimeColumn,
    RangeEndpointSwitch,
    RangeTimeColumns,
    IconClockCircle,
    IconCalendar,
    PanelShortcuts,
    PanelFooter,
    RenderFunction,
    DatePanel,
    WeekPanel,
    MonthPanel,
    YearPanel,
    QuarterPanel,
  },
  props: {
    orderError: String,
    quickTimeDisabled: Function as PropType<(date: Date, side: 'start' | 'end') => boolean>,
    rangeGrouping: { type: String as PropType<'endpoint' | 'part'>, default: 'part' },
    activeIndex: { type: Number, default: 0 },
    mode: {
      type: String as PropType<Mode>,
      default: 'date',
    },
    value: {
      type: Array as PropType<Array<Dayjs | undefined>>,
      default: () => [],
    },
    timePickerValue: Array as PropType<Dayjs[]>,
    showTime: {
      type: Boolean,
    },
    showConfirmBtn: {
      type: Boolean,
    },
    prefixCls: {
      type: String,
      required: true,
    },
    shortcuts: {
      type: Array as PropType<ShortcutType[]>,
      default: () => [],
    },
    shortcutsPosition: {
      type: String as PropType<DateRangePickerProps['shortcutsPosition']>,
      default: 'bottom',
    },
    displayFormat: String,
    format: {
      type: String,
      required: true,
    },
    dayStartOfWeek: {
      type: Number as PropType<WeekStart>,
      default: 0,
    },
    disabledDate: {
      type: Function as PropType<RangeDisabledDate>,
    },
    disabledTime: {
      type: Function as PropType<RangeDisabledTime>,
    },
    timePickerProps: {
      type: Object as PropType<DateRangePickerProps['timePickerProps']>,
    },
    extra: {
      type: Function as PropType<RenderFunc>,
    },
    dateRender: {
      type: Function as PropType<RenderFunc>,
    },
    startHeaderProps: {
      type: Object as PropType<StartHeaderProps>,
      default: () => ({}),
    },
    endHeaderProps: {
      type: Object as PropType<StartHeaderProps>,
      default: () => ({}),
    },
    confirmBtnDisabled: {
      type: Boolean,
    },
    disabled: {
      type: Array as PropType<boolean[]>,
      default: () => [false, false],
    },
    visible: {
      type: Boolean,
    },
    startHeaderMode: {
      type: String as PropType<'year' | 'month'>,
    },
    endHeaderMode: {
      type: String as PropType<'year' | 'month'>,
    },
    abbreviation: {
      type: Boolean,
    },
  },
  emits: [
    'activate',
    'cell-click',
    'cell-mouse-enter',
    'range-mouse-leave',
    'time-picker-select',
    'shortcut-click',
    'shortcut-mouse-enter',
    'shortcut-mouse-leave',
    'confirm',
    'start-header-label-click',
    'end-header-label-click',
    'start-header-select',
    'end-header-select',
  ],
  setup(props, { emit }) {
    const {
      prefixCls,
      shortcuts,
      shortcutsPosition,
      format,
      value,
      disabledDate,
      startHeaderProps,
      endHeaderProps,
      dateRender,
      visible,
      startHeaderMode,
      endHeaderMode,
    } = toRefs(props)

    const showShortcuts = computed(() => isArray(shortcuts.value) && shortcuts.value.length)

    const classNames = computed(() => [
      `${prefixCls.value}-range-container`,
      {
        [`${prefixCls.value}-range-container-panel-only`]: true,
        [`${prefixCls.value}-range-container-shortcuts-placement-left`]:
          showShortcuts.value && shortcutsPosition.value === 'left',
        [`${prefixCls.value}-range-container-shortcuts-placement-right`]:
          showShortcuts.value && shortcutsPosition.value === 'right',
      },
    ])

    const currentDateView = ref<'date' | 'time'>('date')

    watch(visible, (newVal, oldVal) => {
      if (newVal && !oldVal) {
        currentDateView.value = 'date'
      }
    })

    function getShortcutValue(shortcut: ShortcutType) {
      return getDayjsValue(
        normalizeRangeValue(isFunction(shortcut.value) ? shortcut.value() : shortcut.value) as CalendarValue[],
        shortcut.format || format.value,
      )
    }

    function onShortcutClick(shortcut: ShortcutType) {
      emit('shortcut-click', getShortcutValue(shortcut), shortcut)
    }
    function onShortcutMouseEnter(shortcut: ShortcutType) {
      emit('shortcut-mouse-enter', getShortcutValue(shortcut))
    }
    function onShortcutMouseLeave(shortcut: ShortcutType) {
      emit('shortcut-mouse-leave', getShortcutValue(shortcut))
    }

    function onPanelCellClick(date: Dayjs) {
      emit('cell-click', date)
    }

    function onPanelCellMouseEnter(date: Dayjs) {
      emit('cell-mouse-enter', date)
    }

    function onConfirmBtnClick() {
      emit('confirm')
    }

    function onStartPanelHeaderLabelClick(type: 'year' | 'month') {
      emit('start-header-label-click', type)
    }

    function onEndPanelHeaderLabelClick(type: 'year' | 'month') {
      emit('end-header-label-click', type)
    }

    function onStartHeaderPanelSelect(date: Dayjs) {
      emit('start-header-select', date)
    }

    function onEndHeaderPanelSelect(date: Dayjs) {
      emit('end-header-select', date)
    }

    function getDisabledDateFunc(index: 0 | 1) {
      return (current: Date) =>
        (props.disabled[0] && props.disabled[1]) ||
        (isFunction(disabledDate?.value) && disabledDate.value!(current, index === 0 ? 'start' : 'end')) ||
        false
    }

    function getDateRenderFunc(index: 0 | 1): RenderFunc | undefined {
      return isFunction(dateRender?.value)
        ? (props: Record<string, unknown>) => {
            const mergeProps = {
              ...props,
              type: index === 0 ? 'start' : 'end',
            }
            return dateRender.value!(mergeProps)
          }
        : undefined
    }

    const shortcutsProps = reactive({
      prefixCls,
      shortcuts,
      onItemClick: onShortcutClick,
      onItemMouseEnter: onShortcutMouseEnter,
      onItemMouseLeave: onShortcutMouseLeave,
    })

    const startPanelProps = computed(() => ({
      ...startHeaderProps.value,
      rangeValues: value.value,
      disabledDate: getDisabledDateFunc(0),
      dateRender: getDateRenderFunc(0),
      onSelect: startHeaderMode.value ? onStartHeaderPanelSelect : onPanelCellClick,
      onCellMouseEnter: onPanelCellMouseEnter,
      onHeaderLabelClick: onStartPanelHeaderLabelClick,
    }))

    const endPanelProps = computed(() => ({
      ...endHeaderProps.value,
      rangeValues: value.value,
      disabledDate: getDisabledDateFunc(1),
      dateRender: getDateRenderFunc(1),
      onSelect: endHeaderMode.value ? onEndHeaderPanelSelect : onPanelCellClick,
      onCellMouseEnter: onPanelCellMouseEnter,
      onHeaderLabelClick: onEndPanelHeaderLabelClick,
    }))

    const { t, i18nMessage } = useI18n()
    const summaryValue = (index: number) =>
      props.value[index]?.format(
        props.mode === 'quarter' ? 'YYYY-[Q]Q' : props.showTime ? 'YYYY-MM-DD' : (props.displayFormat ?? props.format),
      )
    const switchAction = computed(() =>
      currentDateView.value === 'date'
        ? t('datePicker.selectTime')
        : (i18nMessage.value.datePicker.selectDate ?? t('datePicker.placeholder.date')),
    )
    const switchValue = computed(() => {
      const values = [0, 1].map((index) =>
        currentDateView.value === 'date'
          ? props.value[index]?.format(props.timePickerProps?.format || 'HH:mm:ss')
          : summaryValue(index),
      )
      if (props.rangeGrouping === 'endpoint') return values[props.activeIndex]
      return values.some(Boolean) ? values.map((value) => value || '—').join(' – ') : undefined
    })
    const calendars = { date: DatePanel, week: WeekPanel, month: MonthPanel, year: YearPanel, quarter: QuarterPanel }
    const groupedCalendars = computed(() => {
      const endpoint = props.activeIndex === 1 ? 1 : 0
      const selection = {
        value: props.value[endpoint],
        rangeValues: props.rangeGrouping === 'part' ? props.value : undefined,
        disabledDate: getDisabledDateFunc(endpoint),
        dateRender: getDateRenderFunc(endpoint),
      }
      const first = {
        component: calendars[startHeaderMode.value || props.mode],
        bindings: { ...startPanelProps.value, ...selection },
      }
      if (props.rangeGrouping === 'endpoint') {
        return [
          {
            ...first,
            bindings: {
              ...first.bindings,
              headerOperations: {
                ...props.startHeaderProps.headerOperations,
                ...props.endHeaderProps.headerOperations,
              },
            },
          },
        ]
      }
      return [
        first,
        { component: calendars[endHeaderMode.value || props.mode], bindings: { ...endPanelProps.value, ...selection } },
      ]
    })
    const showQuickTime = computed(() => props.rangeGrouping === 'endpoint' && props.showTime && props.mode === 'date')
    const quickTimeDate = computed(() => props.value[props.activeIndex] ?? props.startHeaderProps.headerValue)
    const quickTimes = computed(() => {
      const index = props.activeIndex
      const step = props.timePickerProps?.step
      return Array.from({ length: 48 }, (_, slot) => {
        const hour = Math.floor(slot / 2)
        const minute = (slot % 2) * 30
        const candidate = quickTimeDate.value.hour(hour).minute(minute).second(0).millisecond(0)
        const label = String(hour).padStart(2, '0') + ':' + String(minute).padStart(2, '0')
        const disabled =
          props.disabled[index] ||
          candidate.hour() !== hour ||
          hour % (step?.hour || 1) !== 0 ||
          minute % (step?.minute || 1) !== 0 ||
          props.quickTimeDisabled?.(candidate.toDate(), index ? 'end' : 'start')
        return {
          label,
          value: label,
          candidate,
          disabled,
          selected: !!props.value[index] && candidate.isSame(props.value[index], 'second'),
        }
      }).filter((item) => !item.disabled || !props.timePickerProps?.hideDisabledOptions)
    })
    const quickScrollValue = computed(() => {
      const current = props.value[props.activeIndex] ?? props.timePickerValue?.[props.activeIndex]
      if (!current) return undefined
      const target = current.hour() * 60 + current.minute()
      return (
        quickTimes.value.find((item) => item.candidate.hour() * 60 + item.candidate.minute() >= target)?.value ??
        quickTimes.value[quickTimes.value.length - 1]?.value
      )
    })
    function selectQuickTime(label: string | number) {
      const item = quickTimes.value.find((item) => item.value === label)
      if (item && !item.disabled) emit('time-picker-select', item.candidate, props.activeIndex ? 'end' : 'start')
    }
    return {
      t,
      switchAction,
      switchValue,
      groupedCalendars,
      showQuickTime,
      quickTimes,
      quickScrollValue,
      selectQuickTime,
      summaryValue,
      timeBindings: (index: number) => ({
        visible: true,
        disabled: props.disabled[index],
        format: props.timePickerProps?.format,
        step: props.timePickerProps?.step,
        use12Hours: props.timePickerProps?.use12Hours,
        hideDisabledOptions: props.timePickerProps?.hideDisabledOptions,
        ...props.disabledTime?.(
          (props.value[index] ?? props.startHeaderProps.headerValue).toDate(),
          index ? 'end' : 'start',
        ),
      }),
      endpointLabel: (index: number) =>
        t(
          props.showTime
            ? index
              ? 'datePicker.endTime'
              : 'datePicker.startTime'
            : `datePicker.rangePlaceholder.${props.mode}.${index}`,
        ),
      classNames,
      showShortcuts,
      shortcutsProps,
      onConfirmBtnClick,
      currentDateView,
    }
  },
})
</script>
