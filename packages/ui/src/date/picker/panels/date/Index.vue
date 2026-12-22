<template>
  <div :class="prefixCls">
    <DateTimeBar
      v-if="showTime"
      :value="datetimeValue !== undefined ? datetimeValue : value"
      :header-value="headerValue"
      :time-picker-value="timePickerValue"
      :time-picker-props="timePickerProps"
      :show-now-button="showTimeNowButton"
      :disabled-date="datetimeDisabledDate || disabledDate"
      :disabled-time="disabledTime"
      :disabled="Boolean(disabled)"
      :date-placeholder="datePlaceholder"
      :time-placeholder="timePlaceholder"
      @date-select="onDateInputSelect"
      @time-select="onTimePanelSelect"
    />
    <div :class="`${prefixCls}-inner`">
      <PanelHeader
        v-bind="{
          ...headerOperations,
          icons: headerIcons,
        }"
        :prefix-cls="pickerPrefixCls"
        :title="headerTitle"
        :mode="mode"
        :value="headerValue"
        :disabled="disabled"
        :on-label-click="onHeaderLabelClick"
        @header-select="$emit('header-select', $event)"
      />
      <PanelWeekList :prefix-cls="pickerPrefixCls" :week-list="weekList" />
      <PanelBody
        :mode="mode"
        :prefix-cls="pickerPrefixCls"
        :rows="rows"
        :value="value"
        :range-values="rangeValues"
        :disabled-date="disabledDate"
        :is-same-time="mergedIsSameTime"
        :date-render="dateRender"
        @cell-click="onCellClick"
        @cell-mouse-enter="onCellMouseEnter"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, PropType, toRefs } from 'vue'
import type { Dayjs } from 'dayjs'
import { RenderFunc } from '../../../../_components/render-function'
import { methods } from '../../../../_utils/date'
import { createNamespace, getPrefixCls } from '../../../../_utils/global-config'
import { calendarMonthDays } from '../../../../_utils/picker-data'
import { TimePickerProps } from '../../../../time/picker/types'
import type {
  Cell,
  DisabledDate,
  DisabledTime,
  HeaderIcons,
  HeaderOperations,
  IsSameTime,
  Mode,
  WeekStart,
} from '../../types'
import { newArray } from '../../utils'
import PanelBody from '../Body.vue'
import DateTimeBar from '../DateTimeBar.vue'
import PanelHeader, { HeaderLabelClickFunc } from '../Header.vue'
import PanelWeekList from '../WeekList.vue'

const ROW_COUNT = 6
const COL_COUNT = 7
const CELL_COUNT = ROW_COUNT * COL_COUNT

function getCellData(time: Dayjs) {
  return {
    label: time.date(),
    value: time,
  }
}

export default defineComponent({
  name: createNamespace('date-picker-date-panel').name,
  components: {
    PanelHeader,
    PanelBody,
    PanelWeekList,
    DateTimeBar,
  },
  props: {
    value: {
      type: Object as PropType<Dayjs>,
    },
    datetimeValue: {
      type: Object as PropType<Dayjs>,
      default: undefined,
    },
    datetimeDisabledDate: {
      type: Function as PropType<DisabledDate>,
    },
    datePlaceholder: String,
    timePlaceholder: String,
    rangeValues: {
      type: Array as PropType<Array<Dayjs | undefined>>,
    },
    headerValue: {
      type: Object as PropType<Dayjs>,
      required: true,
    },
    footerValue: {
      type: Object as PropType<Dayjs>,
    },
    timePickerValue: {
      type: Object as PropType<Dayjs>,
    },
    headerOperations: {
      type: Object as PropType<HeaderOperations>,
      default: () => ({}),
    },
    headerIcons: {
      type: Object as PropType<HeaderIcons>,
      default: () => ({}),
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
    isSameTime: {
      type: Function as PropType<IsSameTime>,
    },
    mode: {
      type: String as PropType<Mode>,
      default: 'date',
    },
    showTime: {
      type: Boolean,
    },
    showTimeNowButton: {
      type: Boolean,
      default: true,
    },
    timePickerProps: {
      type: Object as PropType<Partial<TimePickerProps>>,
    },
    dateRender: {
      type: Function as PropType<RenderFunc>,
    },
    disabled: {
      type: Boolean,
    },
    onHeaderLabelClick: {
      type: Function as PropType<HeaderLabelClickFunc>,
    },
  },
  emits: ['select', 'date-input-select', 'time-picker-select', 'cell-mouse-enter', 'header-select'],
  setup(props, { emit }) {
    const { headerValue, dayStartOfWeek, isSameTime, mode } = toRefs(props)

    const isWeek = computed(() => mode?.value === 'week')
    const prefixCls = computed(() => getPrefixCls(isWeek.value ? 'panel-week' : 'panel-date'))
    const pickerPrefixCls = getPrefixCls('picker')
    const headerTitle = computed(() => headerValue.value.format('YYYY-MM'))

    const weekList = computed(() => {
      const list = [0, 1, 2, 3, 4, 5, 6]
      const index = Math.max(dayStartOfWeek.value % 7, 0)
      return [...list.slice(index), ...list.slice(0, index)]
    })

    const rows = computed(() => {
      const startDate = methods.startOf(headerValue.value, 'month')
      const startDay = startDate.day()
      const days = calendarMonthDays(startDate.year(), startDate.month() + 1)
      const startIndex = weekList.value.indexOf(startDay)
      const flatData = newArray<Cell>(CELL_COUNT)

      for (let i = 0; i < flatData.length; i++) {
        flatData[i] = {
          ...getCellData(methods.add(startDate, i - startIndex, 'day')),
          isPrev: i < startIndex,
          isNext: i > startIndex + days - 1,
        }
      }

      return newArray(ROW_COUNT).map((_, index) => flatData.slice(index * COL_COUNT, (index + 1) * COL_COUNT))
    })

    const mergedIsSameTime = computed(
      () =>
        isSameTime?.value ||
        ((current: Dayjs, target: Dayjs) => {
          return current.isSame(target, 'day')
        }),
    )

    function onCellClick(cellData: Cell) {
      emit('select', cellData.value)
    }

    function onDateInputSelect(date: Dayjs) {
      emit('date-input-select', date)
    }

    function onTimePanelSelect(time: Dayjs) {
      emit('time-picker-select', time)
    }

    function onCellMouseEnter(cellData: Cell) {
      emit('cell-mouse-enter', cellData.value)
    }

    return {
      prefixCls,
      pickerPrefixCls,
      headerTitle,
      rows,
      weekList,
      mergedIsSameTime,
      onCellClick,
      onDateInputSelect,
      onCellMouseEnter,
      onTimePanelSelect,
    }
  },
})
</script>
