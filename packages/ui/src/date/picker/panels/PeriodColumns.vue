<template>
  <div class="c-picker-period-columns" @keydown="onColumnsKeydown">
    <TimeColumn
      custom-scrollbar
      prefix-cls="c-timepicker"
      :visible="visible"
      ariaLabel="Years"
      :list="yearList"
      :value="activeYear"
      @select="onSelectYear"
    />
    <TimeColumn
      v-if="mode === 'month'"
      custom-scrollbar
      prefix-cls="c-timepicker"
      :visible="visible"
      ariaLabel="Months"
      :list="monthList"
      :value="selectedMonth"
      @select="onSelectMonth"
    />
    <TimeColumn
      v-else-if="mode === 'quarter'"
      custom-scrollbar
      prefix-cls="c-timepicker"
      :visible="visible"
      ariaLabel="Quarters"
      :list="quarterList"
      :value="selectedQuarter"
      @select="onSelectQuarter"
    />
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, PropType, ref, watch } from 'vue'
import type { Dayjs } from 'dayjs'
import { dayjs } from '../../../_utils/date'
import { createNamespace } from '../../../_utils/global-config'
import { padStart } from '../../../_utils/pad'
import { navigateTemporalColumns } from '../../../_utils/temporal-keyboard'
import TimeColumn from '../../../time/picker/TimeColumn.vue'
import type { TimeListItem } from '../../../time/picker/types'
import { dateMonthLabel } from '../../date-labels'
import useInjectDatePickerTransform from '../hooks/use-inject-datepicker-transform'
import type { DisabledDate } from '../types'

const DEFAULT_START_YEAR = 1901
const DEFAULT_END_YEAR = 2100
const MONTH_KEYS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const

export default defineComponent({
  name: createNamespace('date-picker-period-columns').name,
  components: { TimeColumn },
  props: {
    mode: {
      type: String as PropType<'year' | 'month' | 'quarter'>,
      required: true,
    },
    headerValue: {
      type: Object as PropType<Dayjs>,
      required: true,
    },
    value: {
      type: Object as PropType<Dayjs>,
    },
    rangeValues: {
      type: Array as PropType<Array<Dayjs | undefined>>,
    },
    disabledDate: {
      type: Function as PropType<DisabledDate>,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    abbreviation: {
      type: Boolean,
      default: true,
    },
    visible: {
      type: Boolean,
      default: true,
    },
  },
  emits: ['select', 'navigate'],
  setup(props, { emit }) {
    const datePickerT = useInjectDatePickerTransform()

    const browsedYear = ref<number>()
    watch(
      () => [props.value?.year(), props.headerValue.year()],
      () => {
        browsedYear.value = undefined
      },
    )

    const yearBounds = computed(() => {
      const years = [DEFAULT_START_YEAR, DEFAULT_END_YEAR, props.headerValue.year()]
      if (props.value) years.push(props.value.year())
      if (browsedYear.value !== undefined) years.push(browsedYear.value)
      props.rangeValues?.forEach((item) => {
        if (item) years.push(item.year())
      })
      return {
        start: Math.min(...years),
        end: Math.max(...years),
      }
    })

    const activeYear = computed(
      () => browsedYear.value ?? (props.value ? props.value.year() : props.headerValue.year()),
    )
    const hasValue = computed(() => Boolean(props.value))

    function isPointDisabled(candidate: Dayjs) {
      return Boolean(props.disabled || props.disabledDate?.(candidate.toDate()))
    }

    function isYearDisabled(year: number) {
      if (props.disabled) return true
      if (!props.disabledDate) return false
      if (props.mode === 'year') {
        return isPointDisabled(dayjs(`${year}-01-01`))
      }
      if (props.mode === 'month') {
        for (let m = 1; m <= 12; m++) {
          if (!isPointDisabled(dayjs(`${year}-${padStart(m, 2, '0')}-01`))) return false
        }
        return true
      }
      for (let q = 1; q <= 4; q++) {
        const month = (q - 1) * 3 + 1
        if (!isPointDisabled(dayjs(`${year}-${padStart(month, 2, '0')}-01`))) return false
      }
      return true
    }

    const yearList = computed<TimeListItem[]>(() => {
      const { start, end } = yearBounds.value
      const selectedYear = props.mode === 'year' ? props.value?.year() : activeYear.value
      const items: TimeListItem[] = []
      for (let year = start; year <= end; year++) {
        items.push({
          label: String(year),
          value: year,
          disabled: isYearDisabled(year),
          selected: props.mode === 'year' ? hasValue.value && selectedYear === year : selectedYear === year,
        })
      }
      return items
    })

    const monthList = computed<TimeListItem[]>(() => {
      if (props.mode !== 'month') return []
      const year = activeYear.value
      const chosenMonth = props.value && props.value.year() === year ? props.value.month() + 1 : undefined
      return MONTH_KEYS.map((key, index) => {
        const month = index + 1
        const shortLabel = datePickerT(`datePicker.month.short.${key}`)
        const longLabel = datePickerT(`datePicker.month.long.${key}`)
        const isCjkShort = props.abbreviation !== false && shortLabel.endsWith('月')
        const label = isCjkShort ? String(month) : dateMonthLabel(props.abbreviation, shortLabel, longLabel)
        const candidate = dayjs(`${year}-${padStart(month, 2, '0')}-01`)
        return {
          label,
          value: month,
          disabled: isPointDisabled(candidate),
          selected: chosenMonth === month,
        }
      })
    })

    const quarterList = computed<TimeListItem[]>(() => {
      if (props.mode !== 'quarter') return []
      const year = activeYear.value
      const chosenQuarter =
        props.value && props.value.year() === year ? Math.floor(props.value.month() / 3) + 1 : undefined
      return [1, 2, 3, 4].map((q) => {
        const month = (q - 1) * 3 + 1
        const candidate = dayjs(`${year}-${padStart(month, 2, '0')}-01`)
        return {
          label: `Q${q}`,
          value: q,
          disabled: isPointDisabled(candidate),
          selected: chosenQuarter === q,
        }
      })
    })

    const selectedMonth = computed(() =>
      props.value && props.value.year() === activeYear.value ? props.value.month() + 1 : undefined,
    )
    const selectedQuarter = computed(() =>
      props.value && props.value.year() === activeYear.value ? Math.floor(props.value.month() / 3) + 1 : undefined,
    )

    function onSelectYear(rawYear: number | string) {
      const year = Number(rawYear)
      if (props.disabled) return
      if (props.mode === 'year') {
        const candidate = dayjs(`${year}-01-01`)
        if (!isPointDisabled(candidate)) emit('select', candidate)
        return
      }
      if (props.value) {
        const month = props.mode === 'quarter' ? Math.floor(props.value.month() / 3) * 3 + 1 : props.value.month() + 1
        const candidate = dayjs(`${year}-${padStart(month, 2, '0')}-01`)
        if (!isPointDisabled(candidate)) {
          browsedYear.value = undefined
          emit('navigate', candidate)
          emit('select', candidate)
          return
        }
      }
      browsedYear.value = year
      emit('navigate', props.headerValue.year(year))
    }

    function onSelectMonth(rawMonth: number | string) {
      const month = Number(rawMonth)
      const candidate = dayjs(`${activeYear.value}-${padStart(month, 2, '0')}-01`)
      if (!isPointDisabled(candidate)) {
        emit('select', candidate)
      }
    }

    function onSelectQuarter(rawQuarter: number | string) {
      const quarter = Number(rawQuarter)
      const month = (quarter - 1) * 3 + 1
      const candidate = dayjs(`${activeYear.value}-${padStart(month, 2, '0')}-01`)
      if (!isPointDisabled(candidate)) {
        emit('select', candidate)
      }
    }

    return {
      onColumnsKeydown: (event: KeyboardEvent) => navigateTemporalColumns(event, '[role=listbox]', '[role=option]'),
      activeYear,
      yearList,
      monthList,
      quarterList,
      selectedMonth,
      selectedQuarter,
      onSelectYear,
      onSelectMonth,
      onSelectQuarter,
    }
  },
})
</script>
