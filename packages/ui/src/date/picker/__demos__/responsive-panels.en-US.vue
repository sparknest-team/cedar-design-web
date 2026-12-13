<script setup lang="ts">
import { ref } from 'vue'

const selected = ref('2026-10-20 09:30:00')
const selectedRange = ref(['2026-10-20 09:30:00', '2026-10-22 18:00:00'])
const position = ref<'left' | 'right' | 'bottom'>('left')
const positions = ['left', 'right', 'bottom'].map((value) => ({
  label: value,
  value,
}))
const types = ['date', 'month', 'year'] as const
const shortcuts = [{ label: 'October workdays', value: '2026-10-20 09:30:00' }]
const rangeShortcuts = [
  {
    label: 'October workdays',
    value: ['2026-10-20 09:30:00', '2026-10-22 18:00:00'],
  },
]
</script>
<template>
  <div>
    <c-form-item layout="vertical" size="sm" label="Panel shortcut position">
      <c-radio-group
        v-model="position"
        aria-label="Panel shortcut position"
        :options="positions"
        variant="enclosed"
        size="sm"
      />
    </c-form-item>

    <section v-for="type in types" :key="type" :aria-label="'Standalone ' + type + ' panel'">
      <h4>{{ type }} · DatePicker / DateRangePicker</h4>
      <c-date-picker :type="type" :disable-confirm="false" />
      <c-date-range-picker :type="type" :disable-confirm="false" />
    </section>
    <section aria-label="Standalone date-time panel">
      <h4>DatePicker · Time and shortcuts</h4>
      <c-date-picker
        v-model="selected"
        show-time
        :shortcuts="shortcuts"
        :shortcuts-position="position"
        :disable-confirm="false"
      />
    </section>
    <p role="status" aria-label="Saved date and time">{{ selected }}</p>
    <section aria-label="Standalone date-time range panel">
      <h4>DateRangePicker · Time and shortcuts</h4>
      <c-date-range-picker
        v-model="selectedRange"
        show-time
        :shortcuts="rangeShortcuts"
        :shortcuts-position="position"
        :disable-confirm="false"
      />
    </section>
    <p role="status" aria-label="Saved date-time range">{{ selectedRange }}</p>
  </div>
</template>
