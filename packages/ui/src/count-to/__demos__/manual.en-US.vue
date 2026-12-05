<template>
  <c-space direction="column">
    <c-count-to ref="countToRef" :to="123456" :auto-start="false" />
    <c-space>
      <c-button status="primary" @click="countToRef?.start()">Start</c-button>
      <c-button @click="countToRef?.pause()">Pause</c-button>
      <c-button @click="countToRef?.reset()">Reset</c-button>
    </c-space>
  </c-space>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import type { CountToInstance } from '@cedar-design/ui-vue/count-to'

const countToRef = ref<CountToInstance>()
</script>
