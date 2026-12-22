<template>
  <div :class="prefixCls">
    <div :class="`${prefixCls}-inner`">
      <PeriodColumns
        mode="month"
        :header-value="headerValue"
        :value="value"
        :range-values="rangeValues"
        :disabled-date="disabledDate"
        :disabled="disabled"
        :abbreviation="abbreviation"
        @select="$emit('select', $event)"
        @navigate="$emit('navigate', $event)"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, PropType } from 'vue'
import type { Dayjs } from 'dayjs'
import { RenderFunc } from '../../../../_components/render-function'
import { createNamespace, getPrefixCls } from '../../../../_utils/global-config'
import type { DisabledDate, HeaderIcons, HeaderOperations } from '../../types'
import type { HeaderLabelClickFunc } from '../Header.vue'
import PeriodColumns from '../PeriodColumns.vue'

export default defineComponent({
  name: createNamespace('date-picker-month-panel').name,
  components: { PeriodColumns },
  props: {
    headerValue: {
      type: Object as PropType<Dayjs>,
      required: true,
    },
    headerOperations: {
      type: Object as PropType<HeaderOperations>,
      default: () => ({}),
    },
    headerIcons: {
      type: Object as PropType<HeaderIcons>,
      default: () => ({}),
    },
    value: {
      type: Object as PropType<Dayjs>,
    },
    disabledDate: {
      type: Function as PropType<DisabledDate>,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    rangeValues: {
      type: Array as PropType<Array<Dayjs | undefined>>,
    },
    dateRender: {
      type: Function as PropType<RenderFunc>,
    },
    onHeaderLabelClick: {
      type: Function as PropType<HeaderLabelClickFunc>,
    },
    abbreviation: {
      type: Boolean,
      default: true,
    },
  },
  emits: ['select', 'navigate', 'cell-mouse-enter'],
  setup() {
    const prefixCls = computed(() => getPrefixCls('panel-month'))
    return { prefixCls }
  },
})
</script>
