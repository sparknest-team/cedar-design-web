<template>
  <div :class="prefixCls">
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
        :on-label-click="onHeaderLabelClick"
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
    <div v-if="showTime" :class="`${prefixCls}-timepicker`">
      <header :class="`${prefixCls}-timepicker-title`">{{ datePickerT('datePicker.selectTime') }}</header>
      <TimePanel
        :visible="true"
        v-bind="
          {
            ...timePickerProps,
            ...disabledTimeProps,
          } as any
        "
        hide-footer
        :value="value ? timePickerValue : undefined"
        :disabled="disabled"
        @select="onTimePanelSelect"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, PropType, toRefs } from 'vue'
import type { Dayjs } from 'dayjs'
import { RenderFunc } from '../../../../_components/render-function'
import { getDateValue, getNow, methods } from '../../../../_utils/date'
import { createNamespace, getPrefixCls } from '../../../../_utils/global-config'
import { calendarMonthDays } from '../../../../_utils/picker-data'
import TimePanel from '../../../../time/picker/Panel.vue'
import { TimePickerProps } from '../../../../time/picker/types'
import { useScopedDate } from '../../../date-locale'
import useDatePickerTransform from '../../hooks/use-inject-datepicker-transform'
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
    TimePanel,
  },
  props: {
    value: {
      type: Object as PropType<Dayjs>,
    },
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
  emits: ['select', 'time-picker-select', 'cell-mouse-enter'],
  setup(props, { emit }) {
    const { headerValue, footerValue, dayStartOfWeek, isSameTime, mode, showTime, disabledTime } = toRefs(props)

    const datePickerT = useDatePickerTransform()
    const scoped = useScopedDate()

    const isWeek = computed(() => mode?.value === 'week')

    const prefixCls = computed(() => getPrefixCls(isWeek.value ? 'panel-week' : 'panel-date'))

    const pickerPrefixCls = getPrefixCls('picker')

    const headerTitle = computed(() => headerValue.value.format('YYYY-MM'))

    const disabledTimeProps = computed(
      () => (showTime.value && disabledTime?.value?.(getDateValue(footerValue?.value || getNow()))) || {},
    )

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

      const rows = newArray(ROW_COUNT).map((_, index) => {
        const row = flatData.slice(index * COL_COUNT, (index + 1) * COL_COUNT)
        if (isWeek.value) {
          // 取第一个作为周 cell 的值
          const valueOfWeek = row[0].value
          row.unshift({
            label: scoped(valueOfWeek).week(),
            value: valueOfWeek,
          })
        }
        return row
      })

      return rows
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
      weekList: computed(() => (isWeek.value ? [-1, ...weekList.value] : weekList.value)),
      mergedIsSameTime,
      disabledTimeProps,
      onCellClick,
      onCellMouseEnter,
      onTimePanelSelect,
      datePickerT,
    }
  },
})
</script>
