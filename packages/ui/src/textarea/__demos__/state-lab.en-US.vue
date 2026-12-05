<script setup>
import { reactive as __demoReactive, ref } from 'vue'

const value = ref('This multiline text can be edited.')
const __demoState = __demoReactive({
  disabled: false,
  readonly: false,
  error: false,
})
</script>
<template>
  <c-space direction="column" :size="16">
    <c-space wrap>
      <c-checkbox v-model="__demoState['disabled']">disabled</c-checkbox>
      <c-checkbox v-model="__demoState['readonly']">readonly</c-checkbox>
      <c-checkbox v-model="__demoState['error']">error</c-checkbox>
    </c-space>
    <c-textarea v-model="value" v-bind="__demoState"></c-textarea>
  </c-space>
</template>
