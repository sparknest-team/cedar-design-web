<script setup>
import { reactive as __demoReactive, ref } from 'vue'

const value = ref('Engineering')
const options = [{ value: 'Engineering' }, { value: 'Engineering platform' }, { value: 'Design' }]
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
    <c-auto-complete v-model="value" :options="options" clearable v-bind="__demoState"></c-auto-complete>
  </c-space>
</template>
