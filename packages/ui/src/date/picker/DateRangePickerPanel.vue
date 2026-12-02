<template>
  <div :class="classNames">
    <PanelShortcuts v-if="showShortcuts && shortcutsPosition === 'left'" v-bind="shortcutsProps" />
    <div :class="`${prefixCls}-range-panel-wrapper`">
      <div v-if="rangeGrouping === 'endpoint'" class="c-range-grouping-summary">
        <CButton
          v-for="index in [0, 1]"
          :key="index"
          variant="text"
          :aria-pressed="activeIndex === index"
          :aria-label="[endpointLabel(index), value[index]?.format(displayFormat ?? format)].filter(Boolean).join(' ')"
          :disabled="disabled[index]"
          @click="$emit('activate', index)"
        >
          <span>{{ summaryValue(index) || endpointLabel(index) }}</span>
          <strong v-if="showTime && value[index]">{{
            value[index]?.format(timePickerProps?.format || 'HH:mm:ss')
          }}</strong>
        </CButton>
      </div>
      <template v-if="rangeGrouping">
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
        <div v-else class="c-grouped-time-columns">
          <div v-for="index in timeIndexes" :key="index" role="group" :aria-label="endpointLabel(index)">
            <TimePanel
              v-bind="timeBindings(index)"
              :value="value[index]"
              :disabled="disabled[index]"
              visible
              hide-footer
              @select="(time) => $emit('time-picker-select', time, index ? 'end' : 'start')"
            />
          </div>
        </div>
        <div
          v-if="showTime || mode === 'quarter'"
          class="c-grouped-date-current"
          :class="{ 'c-grouped-date-current--inline': showTime }"
        >
          <span class="c-grouped-date-caption">
            <small class="c-grouped-date-label">{{ endpointLabel(activeIndex) }}</small>
            <small v-if="showTime" class="c-grouped-date-short-label">{{ shortLabels[activeIndex] }}</small>
            <span
              >{{ summaryValue(activeIndex) || '—'
              }}<template v-if="showTime && value[activeIndex]">{{
                ' ' + value[activeIndex]?.format(timePickerProps?.format || 'HH:mm:ss')
              }}</template></span
            >
          </span>
          <div v-if="showTime" class="c-grouped-date-clock">
            <CButton
              variant="text"
              :aria-label="currentDateView === 'date' ? t('datePicker.selectTime') : t('datePicker.placeholder.date')"
              @click="currentDateView = currentDateView === 'date' ? 'time' : 'date'"
            >
              <template #icon> <IconClockCircle v-if="currentDateView === 'date'" /><IconCalendar v-else /> </template>
            </CButton>
          </div>
        </div>
      </template>
      <div v-else :class="`${prefixCls}-range`">
        <div :class="`${prefixCls}-range-wrapper`" @mouseleave="$emit('range-mouse-leave')">
          <template v-if="startHeaderMode || endHeaderMode">
            <YearPanel v-if="startHeaderMode === 'year'" v-bind="startPanelProps" />
            <YearPanel v-if="endHeaderMode === 'year'" v-bind="endPanelProps" />
            <MonthPanel v-else-if="startHeaderMode === 'month'" v-bind="startPanelProps" :abbreviation="abbreviation" />
            <MonthPanel v-else-if="endHeaderMode === 'month'" v-bind="endPanelProps" :abbreviation="abbreviation" />
          </template>
          <template v-else>
            <!-- week -->
            <template v-if="mode === 'week'">
              <WeekPanel v-bind="startPanelProps" :day-start-of-week="dayStartOfWeek" />
              <WeekPanel v-bind="endPanelProps" :day-start-of-week="dayStartOfWeek" />
            </template>
            <!-- month -->
            <template v-else-if="mode === 'month'">
              <MonthPanel v-bind="startPanelProps" :abbreviation="abbreviation" />
              <MonthPanel v-bind="endPanelProps" :abbreviation="abbreviation" />
            </template>
            <!-- year -->
            <template v-else-if="mode === 'year'">
              <YearPanel v-bind="startPanelProps" />
              <YearPanel v-bind="endPanelProps" />
            </template>
            <!-- quarter -->
            <template v-else-if="mode === 'quarter'">
              <QuarterPanel v-bind="startPanelProps" />
              <QuarterPanel v-bind="endPanelProps" />
            </template>
            <!-- date -->
            <template v-else>
              <DatePanel
                v-model:currentView="currentDateView"
                v-bind="startPanelProps"
                is-range
                :value="value && value[0]"
                :footer-value="footerValue && footerValue[0]"
                :time-picker-value="timePickerValue && timePickerValue[0]"
                :day-start-of-week="dayStartOfWeek"
                :show-time="showTime"
                :time-picker-props="timePickerProps"
                :disabled-time="getDisabledTimeFunc(0)"
                :disabled="disabled[0]"
                @time-picker-select="onStartTimePickerSelect"
              />
              <DatePanel
                v-model:currentView="currentDateView"
                v-bind="endPanelProps"
                is-range
                :value="value && value[1]"
                :footer-value="footerValue && footerValue[1]"
                :time-picker-value="timePickerValue && timePickerValue[1]"
                :day-start-of-week="dayStartOfWeek"
                :show-time="showTime"
                :time-picker-props="timePickerProps"
                :disabled-time="getDisabledTimeFunc(1)"
                :disabled="disabled[1]"
                @time-picker-select="onEndTimePickerSelect"
              />
            </template>
          </template>
        </div>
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
import { usePickerRangeLabels } from '../../_components/picker-field/range-labels'
import RenderFunction, { RenderFunc } from '../../_components/render-function'
import { getDayjsValue } from '../../_utils/date'
import { createNamespace } from '../../_utils/global-config'
import { isArray, isFunction } from '../../_utils/is'
import pick from '../../_utils/pick'
import CButton from '../../button/base'
import { useI18n } from '../../locale'
import TimePanel from '../../time/picker/Panel.vue'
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
    TimePanel,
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
    quickTimeDisabled: Function as PropType<(date: Date, side: 'start' | 'end') => boolean>,
    rangeGrouping: String as PropType<'endpoint' | 'part'>,
    activeIndex: { type: Number, default: 0 },
    mode: {
      type: String as PropType<Mode>,
      default: 'date',
    },
    value: {
      type: Array as PropType<Array<Dayjs | undefined>>,
      default: () => [],
    },
    footerValue: {
      type: Array as PropType<Array<Dayjs | undefined>>,
    },
    timePickerValue: {
      type: Array as PropType<Dayjs[]>,
    },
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
      disabledTime,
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

    function onStartTimePickerSelect(time: Dayjs) {
      emit('time-picker-select', time, 'start')
    }

    function onEndTimePickerSelect(time: Dayjs) {
      emit('time-picker-select', time, 'end')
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

    function getDisabledTimeFunc(index: 0 | 1) {
      return isFunction(disabledTime?.value)
        ? (current: Date) => disabledTime.value!(current, index === 0 ? 'start' : 'end')
        : undefined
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

    const { t } = useI18n()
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
      groupedCalendars,
      shortLabels: usePickerRangeLabels(() => 'time'),
      showQuickTime,
      quickTimes,
      quickScrollValue,
      selectQuickTime,
      summaryValue: (index: number) =>
        props.value[index]?.format(
          props.mode === 'quarter'
            ? 'YYYY-[Q]Q'
            : props.showTime
              ? 'YYYY-MM-DD'
              : (props.displayFormat ?? props.format),
        ),
      timeIndexes: computed(() => (props.rangeGrouping === 'part' ? [0, 1] : [props.activeIndex])),
      timeBindings: (index: number) => ({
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
      pick,
      classNames,
      showShortcuts,
      shortcutsProps,
      startPanelProps,
      endPanelProps,
      getDisabledTimeFunc,
      onConfirmBtnClick,
      currentDateView,
      onStartTimePickerSelect,
      onEndTimePickerSelect,
      onStartHeaderPanelSelect,
      onEndHeaderPanelSelect,
    }
  },
})
</script>
