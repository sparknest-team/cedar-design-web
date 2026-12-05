<script setup lang="ts">
import { ref } from 'vue'

const yesterday = new Date()
yesterday.setDate(yesterday.getDate() - 1)
const selected = ref(yesterday)
const showCurrent = ref(true)
const showNowButton = ref(true)
const exchangeTime = ref(true)
const range = ref(['2025-01-05 09:00', '2025-01-10 18:00'])
</script>
<template>
  <div>
    <p>Use the controls to highlight today or show the Now button.</p>
    <c-checkbox v-model="showCurrent"> Highlight today</c-checkbox>
    <c-checkbox v-model="showNowButton"> Show Now button</c-checkbox>
    <c-date-picker
      v-model="selected"
      value-format="Date"
      :default-picker-value="new Date()"
      :show-current="showCurrent"
      :show-now-button="showNowButton"
      :disable-confirm="false"
    />
    <p>Saved date: {{ selected }}</p>
    <c-checkbox v-model="exchangeTime"> Swap times when dates are picked in reverse</c-checkbox>
    <p>Pick the later date first, then the earlier date and compare the endpoint times.</p>
    <c-date-range-picker
      v-model="range"
      show-time
      format="YYYY-MM-DD HH:mm"
      value-format="YYYY-MM-DD HH:mm"
      :exchange-time="exchangeTime"
      :disable-confirm="false"
    />
    <p>Saved range: {{ range }}</p>
  </div>
</template>
