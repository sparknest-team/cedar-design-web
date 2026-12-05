<template>
  <c-space direction="column" align="flex-start">
    <c-countdown ref="countdownRef" :time="5000" :auto-start="false" format="ss.SSS" @end="handleEnd" />
    <c-space>
      <c-button status="primary" @click="countdownRef?.start()">Start</c-button>
      <c-button @click="countdownRef?.pause()">Pause</c-button>
      <c-button @click="countdownRef?.reset()">Reset</c-button>
    </c-space>
  </c-space>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Message } from '@cedar-design/ui-vue'
import type { CountdownInstance } from '@cedar-design/ui-vue/countdown'

const countdownRef = ref<CountdownInstance>()

const handleEnd = () => {
  Message.info('end!')
}
</script>
