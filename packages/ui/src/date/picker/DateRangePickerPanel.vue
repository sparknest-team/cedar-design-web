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
      <div :class="`${prefixCls}-range`">
        <div @mouseleave="$emit('range-mouse-leave')" :class="`${prefixCls}-range-wrapper`">
          <component
            v-for="(calendar, side) in groupedCalendars"
            :key="side"
            :is="calendar.component"
            v-bind="calendar.bindings"
            :day-start-of-week="dayStartOfWeek"
            :abbreviation="abbreviation"
          />
        </div>
      </div>
      <div v-if="orderError || $slots['summary-shortcuts']" class="c-grouped-date-current">
        <div class="c-grouped-date-feedback">
          <slot name="summary-shortcuts" />
          <p v-if="orderError" class="c-date-panel__order-error" role="alert">{{ orderError }}</p>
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
import { computed, defineComponent, PropType, reactive, toRefs } from 'vue'
import type { Dayjs } from 'dayjs'
import RangeEndpointSwitch from '../../_components/picker-field/RangeEndpointSwitch.vue'
import RenderFunction, { RenderFunc } from '../../_components/render-function'
import { getDayjsValue } from '../../_utils/date'
import { createNamespace } from '../../_utils/global-config'
import { isArray, isFunction } from '../../_utils/is'
import { datePickerDefaultLocale } from '../../locale/defaults/date-picker'
import { useI18n } from '../../locale/runtime'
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
  DateShortcut,
  Mode,
  RangeDisabledDate,
  RangeDisabledTime,
  StartHeaderProps,
  WeekStart,
} from './types'
import { normalizeRangeValue } from './utils'

export default defineComponent({
  name: createNamespace('date-range-picker-panel').name,
  components: {
    RangeEndpointSwitch,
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
    showTimeNowButton: {
      type: Boolean,
      default: true,
    },
    showConfirmBtn: {
      type: Boolean,
    },
    prefixCls: {
      type: String,
      required: true,
    },
    shortcuts: {
      type: Array as PropType<DateShortcut[]>,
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
    readonly: {
      type: Boolean,
      default: false,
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
    'endpoint-date-select',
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

    function getShortcutValue(shortcut: DateShortcut) {
      return getDayjsValue(
        normalizeRangeValue(isFunction(shortcut.value) ? shortcut.value() : shortcut.value) as CalendarValue[],
        shortcut.format || format.value,
      )
    }

    function onShortcutClick(shortcut: DateShortcut) {
      emit('shortcut-click', getShortcutValue(shortcut), shortcut)
    }
    function onShortcutMouseEnter(shortcut: DateShortcut) {
      emit('shortcut-mouse-enter', getShortcutValue(shortcut))
    }
    function onShortcutMouseLeave(shortcut: DateShortcut) {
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
        props.readonly ||
        (props.disabled[0] && props.disabled[1]) ||
        (isFunction(disabledDate?.value) && disabledDate.value!(current, index === 0 ? 'start' : 'end')) ||
        false
    }

    function getDateRenderFunc(index: 0 | 1): RenderFunc | undefined {
      return isFunction(dateRender?.value)
        ? (renderProps: Record<string, unknown>) => {
            const mergeProps = {
              ...renderProps,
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

    const { t } = useI18n(datePickerDefaultLocale)
    const summaryValue = (index: number) =>
      props.value[index]?.format(props.mode === 'quarter' ? 'YYYY-[Q]Q' : (props.displayFormat ?? props.format))

    const calendars = { date: DatePanel, week: WeekPanel, month: MonthPanel, year: YearPanel, quarter: QuarterPanel }
    const isPeriodMode = computed(() => ['year', 'month', 'quarter'].includes(props.mode))

    const groupedCalendars = computed(() => {
      const endpoint = (props.activeIndex === 1 ? 1 : 0) as 0 | 1

      if (isPeriodMode.value) {
        const component = calendars[props.mode]
        if (props.rangeGrouping === 'endpoint') {
          return [
            {
              component,
              bindings: {
                headerValue: endpoint === 0 ? startHeaderProps.value.headerValue : endHeaderProps.value.headerValue,
                value: value.value[endpoint],
                rangeValues: value.value,
                disabled: Boolean(props.readonly || props.disabled[endpoint]),
                disabledDate: getDisabledDateFunc(endpoint),
                onSelect: (date: Dayjs) => emit('endpoint-date-select', date, endpoint),
                onNavigate: (date: Dayjs) =>
                  endpoint === 0 ? onStartHeaderPanelSelect(date) : onEndHeaderPanelSelect(date),
              },
            },
          ]
        }
        return ([0, 1] as const).map((sideIndex) => ({
          component,
          bindings: {
            headerValue: sideIndex === 0 ? startHeaderProps.value.headerValue : endHeaderProps.value.headerValue,
            value: value.value[sideIndex],
            rangeValues: value.value,
            disabled: Boolean(props.readonly || props.disabled[sideIndex]),
            disabledDate: getDisabledDateFunc(sideIndex),
            onSelect: (date: Dayjs) => emit('endpoint-date-select', date, sideIndex),
            onNavigate: sideIndex === 0 ? onStartHeaderPanelSelect : onEndHeaderPanelSelect,
          },
        }))
      }

      const component = calendars[props.mode]
      const buildDateTimeBindings = (sideIndex: 0 | 1) =>
        props.showTime && props.mode === 'date'
          ? {
              showTime: true,
              showTimeNowButton: props.showTimeNowButton,
              datetimeValue: value.value[sideIndex],
              datetimeDisabledDate: getDisabledDateFunc(sideIndex),
              datePlaceholder: t(`datePicker.rangePlaceholder.date.${sideIndex}`),
              timePlaceholder: t(`datePicker.rangePlaceholder.time.${sideIndex}`),
              timePickerValue: props.timePickerValue?.[sideIndex],
              timePickerProps: props.timePickerProps,
              disabledTime: (date: Date) => props.disabledTime?.(date, sideIndex === 0 ? 'start' : 'end') || {},
              onDateInputSelect: (date: Dayjs) => {
                if (props.rangeGrouping === 'endpoint' || sideIndex === 0) {
                  onStartHeaderPanelSelect(date)
                } else {
                  onEndHeaderPanelSelect(date)
                }
                emit('endpoint-date-select', date, sideIndex)
              },
              onTimePickerSelect: (time: Dayjs) => emit('time-picker-select', time, sideIndex === 0 ? 'start' : 'end'),
            }
          : {}

      if (props.rangeGrouping === 'endpoint') {
        return [
          {
            component,
            bindings: {
              ...startHeaderProps.value,
              headerOperations: {
                ...props.startHeaderProps.headerOperations,
                ...props.endHeaderProps.headerOperations,
              },
              value: value.value[endpoint],
              rangeValues: undefined,
              disabled: Boolean(props.readonly || props.disabled[endpoint]),
              disabledDate: getDisabledDateFunc(endpoint),
              dateRender: getDateRenderFunc(endpoint),
              onSelect: onPanelCellClick,
              onCellMouseEnter: onPanelCellMouseEnter,
              onHeaderLabelClick: onStartPanelHeaderLabelClick,
              onHeaderSelect: onStartHeaderPanelSelect,
              ...buildDateTimeBindings(endpoint),
            },
          },
        ]
      }

      return ([0, 1] as const).map((sideIndex) => ({
        component,
        bindings: {
          ...(sideIndex === 0 ? startHeaderProps.value : endHeaderProps.value),
          value: value.value[endpoint],
          rangeValues: value.value,
          disabled: Boolean(props.readonly || props.disabled[sideIndex]),
          disabledDate: getDisabledDateFunc(endpoint),
          dateRender: getDateRenderFunc(sideIndex),
          onSelect: onPanelCellClick,
          onCellMouseEnter: onPanelCellMouseEnter,
          onHeaderLabelClick: sideIndex === 0 ? onStartPanelHeaderLabelClick : onEndPanelHeaderLabelClick,
          onHeaderSelect: sideIndex === 0 ? onStartHeaderPanelSelect : onEndHeaderPanelSelect,
          ...buildDateTimeBindings(sideIndex),
        },
      }))
    })

    return {
      t,
      groupedCalendars,
      summaryValue,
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
    }
  },
})
</script>
