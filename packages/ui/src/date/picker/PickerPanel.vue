<template>
  <div :class="classNames">
    <PanelShortcuts v-if="showShortcutsInLeft" v-bind="shortcutsProps" />
    <div :class="`${prefixCls}-panel-wrapper`">
      <WeekPanel
        v-if="mode === 'week'"
        v-bind="commonPanelProps"
        :day-start-of-week="dayStartOfWeek"
        @header-select="onHeaderPanelSelect"
      />
      <MonthPanel
        v-else-if="mode === 'month'"
        :abbreviation="abbreviation"
        v-bind="commonPanelProps"
        @navigate="onHeaderPanelSelect"
      />
      <YearPanel v-else-if="mode === 'year'" v-bind="commonPanelProps" @navigate="onHeaderPanelSelect" />
      <QuarterPanel v-else-if="mode === 'quarter'" v-bind="commonPanelProps" @navigate="onHeaderPanelSelect" />
      <DatePanel
        v-else
        v-bind="commonPanelProps"
        mode="date"
        :show-time="showTime"
        :show-time-now-button="showTimeNowButton"
        :time-picker-props="timePickerProps"
        :day-start-of-week="dayStartOfWeek"
        :footer-value="footerValue"
        :time-picker-value="timePickerValue"
        :disabled-time="disabledTime"
        @date-input-select="onDateInputSelect"
        @time-picker-select="onTimePickerSelect"
        @header-select="onHeaderPanelSelect"
      />
      <PanelFooter
        :prefix-cls="prefixCls"
        :show-today-btn="showNowButton && !(showConfirmBtn || showShortcutsInBottom)"
        :show-confirm-btn="showConfirmBtn"
        :confirm-btn-disabled="confirmBtnDisabled"
        @today-btn-click="onTodayBtnClick"
        @confirm-btn-click="onConfirmBtnClick"
      >
        <template v-if="extra" #extra>
          <RenderFunction v-if="extra" :render-func="extra" />
        </template>
        <template v-if="showShortcutsInBottom" #btn>
          <PanelShortcuts v-bind="shortcutsProps" />
        </template>
      </PanelFooter>
    </div>
    <PanelShortcuts v-if="showShortcutsInRight" v-bind="shortcutsProps" />
  </div>
</template>
<script lang="ts">
import { computed, defineComponent, PropType, reactive, toRefs } from 'vue'
import type { Dayjs } from 'dayjs'
import RenderFunction, { RenderFunc } from '../../_components/render-function'
import { getDayjsValue, getNow } from '../../_utils/date'
import { createNamespace } from '../../_utils/global-config'
import { isFunction } from '../../_utils/is'
import { TimePickerProps } from '../../time/picker/types'
import DatePanel from './panels/date/Index.vue'
import PanelFooter from './panels/Footer.vue'
import MonthPanel from './panels/month/Index.vue'
import QuarterPanel from './panels/quarter/Index.vue'
import PanelShortcuts from './panels/Shortcuts.vue'
import WeekPanel from './panels/week/Index.vue'
import YearPanel from './panels/year/Index.vue'
import {
  CalendarValue,
  DateShortcut,
  DisabledDate,
  DisabledTime,
  HeaderIcons,
  HeaderOperations,
  WeekStart,
} from './types'

export default defineComponent({
  name: createNamespace('date-picker-panel').name,
  components: {
    DatePanel,
    PanelShortcuts,
    PanelFooter,
    WeekPanel,
    MonthPanel,
    YearPanel,
    QuarterPanel,
    RenderFunction,
  },
  props: {
    mode: {
      type: String,
    },
    headerMode: {
      type: String as PropType<'year' | 'month'>,
    },
    prefixCls: {
      type: String,
      required: true,
    },
    value: {
      type: Object as PropType<Dayjs>,
    },
    headerValue: {
      type: Object as PropType<Dayjs>,
      required: true,
    },
    timePickerValue: {
      type: Object as PropType<Dayjs>,
    },
    showTime: {
      type: Boolean,
    },
    showConfirmBtn: {
      type: Boolean,
    },
    shortcuts: {
      type: Array as PropType<DateShortcut[]>,
      default: () => [],
    },
    shortcutsPosition: {
      type: String as PropType<'left' | 'bottom' | 'right'>,
      default: 'bottom',
    },
    format: {
      type: String,
      required: true,
    },
    dayStartOfWeek: {
      type: Number as PropType<WeekStart>,
      default: 0,
    },
    disabledDate: {
      type: Function as PropType<DisabledDate>,
    },
    disabledTime: {
      type: Function as PropType<DisabledTime>,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    timePickerProps: {
      type: Object as PropType<Partial<TimePickerProps>>,
    },
    extra: {
      type: Function as PropType<RenderFunc>,
    },
    dateRender: {
      type: Function as PropType<RenderFunc>,
    },
    confirmBtnDisabled: {
      type: Boolean,
    },
    showNowButton: {
      type: Boolean,
    },
    showTimeNowButton: {
      type: Boolean,
      default: true,
    },
    headerIcons: {
      type: Object as PropType<HeaderIcons>,
      default: () => ({}),
    },
    headerOperations: {
      type: Object as PropType<HeaderOperations>,
    },
    abbreviation: {
      type: Boolean,
    },
  },
  emits: [
    'cell-click',
    'date-input-select',
    'time-picker-select',
    'shortcut-click',
    'shortcut-mouse-enter',
    'shortcut-mouse-leave',
    'confirm',
    'today-btn-click',
    'header-label-click',
    'header-select',
    'month-header-click',
  ],
  setup(props, { emit }) {
    const {
      prefixCls,
      shortcuts,
      shortcutsPosition,
      format,
      value,
      disabledDate,
      disabled,
      showNowButton,
      dateRender,
      showConfirmBtn,
      headerValue,
      headerIcons,
      headerOperations,
    } = toRefs(props)

    const hasShortcuts = computed(() => Boolean(shortcuts.value && shortcuts.value.length))
    const showShortcutsNowBtn = computed(() => showNowButton.value && showConfirmBtn.value && !hasShortcuts.value)
    const showShortcuts = computed(() => showShortcutsNowBtn.value || hasShortcuts.value)
    const showShortcutsInLeft = computed(() => showShortcuts.value && shortcutsPosition.value === 'left')
    const showShortcutsInRight = computed(() => showShortcuts.value && shortcutsPosition.value === 'right')
    const showShortcutsInBottom = computed(() => showShortcuts.value && shortcutsPosition.value === 'bottom')

    const classNames = computed(() => [
      `${prefixCls.value}-container`,
      {
        [`${prefixCls.value}-container-panel-only`]: true,
        [`${prefixCls.value}-container-shortcuts-placement-left`]: showShortcutsInLeft.value,
        [`${prefixCls.value}-container-shortcuts-placement-right`]: showShortcutsInRight.value,
      },
    ])

    const footerValue = computed(() => value?.value || getNow())

    function getShortcutValue(shortcut: DateShortcut) {
      const { value } = shortcut
      return getDayjsValue((isFunction(value) ? value() : value) as CalendarValue, shortcut.format || format.value)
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

    function onPanelSelect(date: Dayjs) {
      emit('cell-click', date)
    }
    function onDateInputSelect(date: Dayjs) {
      emit('date-input-select', date)
    }
    function onTimePickerSelect(time: Dayjs) {
      emit('time-picker-select', time)
    }
    function onTodayBtnClick() {
      emit('today-btn-click', getNow())
    }
    function onConfirmBtnClick() {
      emit('confirm')
    }
    function onPanelHeaderLabelClick(type: 'year' | 'month') {
      emit('header-label-click', type)
    }
    function onHeaderPanelSelect(date: Dayjs) {
      emit('header-select', date)
    }

    const shortcutsProps = reactive({
      prefixCls,
      shortcuts,
      showNowButton: showShortcutsNowBtn,
      onItemClick: onShortcutClick,
      onItemMouseEnter: onShortcutMouseEnter,
      onItemMouseLeave: onShortcutMouseLeave,
      onNowClick: onTodayBtnClick,
    })

    const commonPanelProps = reactive({
      value,
      headerValue,
      headerIcons,
      headerOperations,
      disabledDate,
      disabled,
      dateRender,
      onSelect: onPanelSelect,
      onHeaderLabelClick: onPanelHeaderLabelClick,
    })

    return {
      classNames,
      showShortcutsInLeft,
      showShortcutsInRight,
      showShortcutsInBottom,
      shortcutsProps,
      commonPanelProps,
      footerValue,
      onTodayBtnClick,
      onConfirmBtnClick,
      onDateInputSelect,
      onTimePickerSelect,
      onHeaderPanelSelect,
    }
  },
})
</script>
