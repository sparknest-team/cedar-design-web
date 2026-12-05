<script setup>
import { computed, ref } from 'vue'

const value = ref('09:30:00')
const coarse = ref(false)
const fiveHours = ref(false)
const blockAfternoon = ref(false)
const accept = ref(true)
const proposals = ref(0)
const disabledHours = () => (blockAfternoon.value ? [15] : [])
function update(next) {
  proposals.value++
  if (accept.value) value.value = next
}
const step = computed(() => ({
  hour: fiveHours.value ? 5 : 1,
  minute: coarse.value ? 30 : 15,
  second: 10,
}))
</script>

<template>
  <c-space class="time-step-demo" direction="column" :size="12" style="width: 100%">
    <c-checkbox v-model="fiveHours"> 12-hour display + 5 Hour step</c-checkbox>
    <c-checkbox v-model="coarse"> Switch to 30 Minute step</c-checkbox>
    <c-checkbox v-model="blockAfternoon"> Disabled 15 point (03 PM)</c-checkbox>
    <c-checkbox v-model="accept"> Parent accepts updates</c-checkbox>
    <p>Confirmation validates against the current step. Changing the rule preserves the submitted value.</p>
    <c-time
      :model-value="value"
      format="HH:mm:ss"
      :use12-hours="fiveHours"
      :step="step"
      :disabled-hours="disabledHours"
      style="width: 100%; max-width: 360px"
      @update:model-value="update"
    />
    <span>{{ value }}</span>
    <span role="status">Proposed changes: {{ proposals }}</span>
  </c-space>
</template>
