<template>
  <c-space direction="column">
    <c-count-to ref="counter" :from="0" :to="100" :duration="duration" @end="ends++" />
    <c-space>
      <c-button @click="duration = duration === 0 ? 600 : 0">Toggle duration</c-button>
      <c-button @click="counter?.reset()">Replay</c-button>
    </c-space>
    <p role="status">
      Duration: {{ duration }}ms; end: {{ ends }}. 0 finishes on the next frame without scheduling continuous animation.
    </p>
  </c-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import type { CountToInstance } from '@cedar-design/ui-vue'

const counter = ref<CountToInstance>()
const duration = ref(0)
const ends = ref(0)
</script>
