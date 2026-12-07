<template>
  <div class="c-timepicker-range-wrapper">
    <template v-for="(panel, position) in panels" :key="panel.index">
      <span v-if="position" class="c-timepicker-range-separator">{{ t('datePicker.rangeSeparator') }}</span>
      <div
        class="c-timepicker-range-panel"
        role="group"
        :aria-label="panel.label"
        @focusin="!panel.options.disabled && emit('activate', panel.index)"
      >
        <button
          v-if="rangeGrouping !== 'endpoint'"
          type="button"
          class="c-timepicker-range-panel-title"
          :aria-pressed="activeIndex === panel.index"
          :disabled="panel.options.disabled"
          @click="emit('activate', panel.index)"
        >
          <span>
            {{ panel.label }}
            <span v-if="panel.index === 1 && showNextDay" class="c-timepicker-range-next-day">{{
              t('datePicker.nextDay')
            }}</span>
          </span>
          <small>{{ panel.clock }}</small>
        </button>
        <Panel
          v-bind="panel.options"
          :value="value?.[panel.index]"
          overlay-scrollbar
          hide-footer
          is-range
          @select="(time) => emit('select', panel.index, time)"
        />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Dayjs } from 'dayjs'
import { useI18n } from '../../locale'
import { resolveTimeFormat } from '../time-format'
import Panel from './Panel.vue'
import type { PanelProps } from './types'

const props = defineProps<{
  activeIndex: number
  rangeGrouping?: 'endpoint' | 'part'
  value?: (Dayjs | undefined)[]
  showNextDay?: boolean
  panelOptions: (index: number) => Partial<PanelProps>
}>()
const emit = defineEmits<{
  activate: [index: number]
  select: [index: number, time: Dayjs]
}>()
const { t } = useI18n()
const panels = computed(() => {
  const indexes = props.rangeGrouping === 'endpoint' ? [props.activeIndex] : [0, 1]
  return indexes.map((index) => {
    const options = props.panelOptions(index)
    return {
      index,
      options,
      label: t(index === 0 ? 'datePicker.startTime' : 'datePicker.endTime'),
      clock: props.value?.[index]?.format(resolveTimeFormat(options).format) ?? '—',
    }
  })
})
</script>
