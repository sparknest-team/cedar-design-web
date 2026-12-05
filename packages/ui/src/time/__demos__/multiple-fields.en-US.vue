<script setup>
import { ref } from 'vue'

const lastEvent = ref('—')
const readonly = ref(false)
const start = ref('09:00:00')
const end = ref('18:00:00')
const range = ref(['09:00:00', '18:00:00'])
</script>
<template>
  <c-space direction="column" :size="12" style="width: 100%">
    <c-checkbox v-model="readonly"> Readonly fields remain focusable</c-checkbox>
    <c-input placeholder="Press here Enter, keeps the time panel closed" />
    <small aria-live="polite">{{ lastEvent }}</small>
    <div aria-live="polite">
      <div>Start model: {{ start ?? 'undefined' }}</div>
      <div>End model: {{ end ?? 'undefined' }}</div>
      <div>Range model: {{ range ?? 'undefined' }}</div>
    </div>
    <p>Click the fields in turn. Opening a new panel closes the previous one and discards its unconfirmed draft.</p>
    <c-time
      v-model="start"
      :readonly="readonly"
      @focus="lastEvent = 'start: focus'"
      @blur="lastEvent = 'start: blur'"
      format="HH:mm:ss"
      placeholder="Start time"
      style="width: 100%; max-width: 360px"
    />
    <c-time
      v-model="end"
      :readonly="readonly"
      @focus="lastEvent = 'end: focus'"
      @blur="lastEvent = 'end: blur'"
      format="HH:mm:ss"
      placeholder="End time"
      style="width: 100%; max-width: 360px"
    />
    <c-time-range
      v-model="range"
      :readonly="readonly"
      @focus="lastEvent = 'range: focus'"
      @blur="lastEvent = 'range: blur'"
      format="HH:mm:ss"
      style="width: 100%; max-width: 360px"
    />
  </c-space>
</template>
