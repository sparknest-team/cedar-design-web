<script setup lang="ts">
import { ref } from 'vue'
import type { DateShortcut } from '@cedar-design/ui-vue'

const selected = ref('2025-01-15')
const viewport = ref('2025-01-01')
const notice = ref('')
const shortcutNotice = ref('')
const shortcuts: DateShortcut[] = [
  { label: 'Next month', value: '2025-02-15' },
  { label: 'Unavailable', value: '2025-03-01', disabled: true },
]
function navigate(value: unknown) {
  if (typeof value === 'string') viewport.value = value
}
function observe(_value: unknown, _dates: unknown, texts: unknown) {
  notice.value = String(texts)
}
function choose(shortcut: DateShortcut) {
  shortcutNotice.value = String(shortcut.label)
}
</script>

<template>
  <c-date
    v-model="selected"
    :input-editable="false"
    format="DD/MM/YYYY"
    :date-picker-props="{ pickerValue: viewport, shortcuts }"
    @update:picker-value="navigate"
    @picker-value-change="observe"
    @select-shortcut="choose"
  />
  <p>Selected date: {{ selected }} · Calendar viewport: {{ viewport }}</p>
  <p>Viewport event: {{ notice }} · Shortcut event: {{ shortcutNotice }}</p>
  <p>Changing months preserves the selected date. Confirm to apply a shortcut.</p>
</template>
