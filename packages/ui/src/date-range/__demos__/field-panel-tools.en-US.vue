<script setup lang="ts">
import { ref } from 'vue'
import type { DateRangeProps } from '@cedar-design/ui-vue'

const grouping = ref<'part' | 'endpoint'>('part')
const selected = ref(['2025-01-15 09:00:00', '2025-01-20 18:00:00'])
const viewport = ref(['2025-01-01 00:00:00', '2025-02-01 00:00:00'])
const notice = ref('')
const shortcutNotice = ref('')
function recentRange(months: number) {
  const end = new Date()
  const start = new Date(end)
  if (months === 0) {
    start.setDate(start.getDate() - 2)
  } else {
    start.setDate(1)
    start.setMonth(start.getMonth() - months)
    const lastDay = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate()
    start.setDate(Math.min(end.getDate(), lastDay))
  }
  return [start, end]
}
const shortcuts: NonNullable<DateRangeProps['shortcuts']> = [
  { label: 'Last 3 days', value: () => recentRange(0) },
  { label: 'Last month', value: () => recentRange(1) },
  { label: 'Last 6 months', value: () => recentRange(6) },
  { label: 'Last year', value: () => recentRange(12) },
]
function navigate(value: unknown) {
  if (Array.isArray(value) && value.length === 2 && value.every((part) => typeof part === 'string'))
    viewport.value = value
}
function observe(_value: unknown, _dates: unknown, texts: unknown) {
  notice.value = String(texts)
}
function choose(shortcut: (typeof shortcuts)[number]) {
  shortcutNotice.value = String(shortcut.label)
}
</script>

<template>
  <div role="group" aria-label="Range selection mode">
    <c-button
      size="sm"
      :variant="grouping === 'part' ? 'tonal' : 'text'"
      :aria-pressed="grouping === 'part'"
      @click="grouping = 'part'"
    >
      Select in sequence
    </c-button>
    <c-button
      size="sm"
      :variant="grouping === 'endpoint' ? 'tonal' : 'text'"
      :aria-pressed="grouping === 'endpoint'"
      @click="grouping = 'endpoint'"
    >
      Edit each endpoint
    </c-button>
  </div>
  <c-date-range
    :range-grouping="grouping"
    show-time
    v-model="selected"
    :input-editable="false"
    format="DD/MM/YYYY HH:mm:ss"
    :picker-value="viewport"
    :shortcuts="shortcuts"
    @update:picker-value="navigate"
    @picker-value-change="observe"
    @select-shortcut="choose"
  />
  <p>Selected range: {{ selected }} · Controlled viewport: {{ viewport }}</p>
  <p>Viewport event: {{ notice }} · Shortcut event: {{ shortcutNotice }}</p>
  <p>Navigation preserves the selected range. Confirm to apply a shortcut.</p>
</template>
