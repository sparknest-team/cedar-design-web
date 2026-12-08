<script setup lang="ts">
import { ref } from 'vue'

const initial = '2025-01-15 09:00:00'
const selected = ref<unknown>(initial)
const viewport = ref('2025-01-01 00:00:00')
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
const shortcuts = [
  { label: 'Last 3 days', value: () => recentRange(0)[0] },
  { label: 'Last month', value: () => recentRange(1)[0] },
  { label: 'Last 6 months', value: () => recentRange(6)[0] },
  { label: 'Last year', value: () => recentRange(12)[0] },
]
function navigate(value: unknown) {
  if (typeof value === 'string') viewport.value = value
}
function observe(_value: unknown, _dates: unknown, texts: unknown) {
  notice.value = String(texts)
}
function choose(shortcut: { label?: unknown }) {
  shortcutNotice.value = String(shortcut.label)
}
</script>

<template>
  <c-date
    show-time
    :default-value="initial"
    @update:model-value="selected = $event"
    :input-editable="false"
    format="DD/MM/YYYY HH:mm:ss"
    :date-picker-props="{ pickerValue: viewport, shortcuts }"
    @update:picker-value="navigate"
    @picker-value-change="observe"
    @select-shortcut="choose"
  />
  <p>Selected date: {{ selected }} · Calendar viewport: {{ viewport }}</p>
  <p>Viewport event: {{ notice }} · Shortcut event: {{ shortcutNotice }}</p>
  <p>Changing months preserves the selected date. Confirm to apply a shortcut.</p>
</template>
