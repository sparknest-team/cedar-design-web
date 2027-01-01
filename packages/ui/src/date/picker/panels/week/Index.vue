<template>
  <DatePanel
    v-bind="$attrs as any"
    mode="week"
    :day-start-of-week="dayStartOfWeek"
    :is-same-time="isSameTime"
    @select="onSelect"
    @cell-mouse-enter="onCellMouseEnter"
    @header-select="$emit('header-select', $event)"
  />
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import type { Dayjs } from 'dayjs'
import { methods } from '../../../../_utils/date'
import { createNamespace } from '../../../../_utils/global-config'
import { useI18n } from '../../../../locale/runtime'
import { IsSameTime, WeekStart } from '../../types'
import DatePanel from '../date/Index.vue'

export default defineComponent({
  name: createNamespace('date-picker-week-panel').name,
  components: {
    DatePanel,
  },
  props: {
    dayStartOfWeek: {
      type: Number as PropType<WeekStart>,
      default: 0,
    },
  },
  emits: ['select', 'cell-mouse-enter', 'header-select'],
  setup(props, { emit }) {
    const { locale } = useI18n()
    const isSameTime: IsSameTime = (current, target) => {
      return methods.isSameWeek(current, target, props.dayStartOfWeek)
    }
    return {
      isSameTime,
      onSelect: (value: Dayjs) => {
        const startDateOfWeek = methods.startOfWeek(value, props.dayStartOfWeek)
        emit('select', startDateOfWeek)
      },
      onCellMouseEnter: (value: Dayjs) => {
        const startDateOfWeek = methods.startOfWeek(value, props.dayStartOfWeek)
        emit('cell-mouse-enter', startDateOfWeek)
      },
    }
  },
})
</script>
