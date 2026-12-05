<script setup>
import { reactive as __demoReactive, ref } from 'vue'

const value = ref('shanghai')
const options = [
  {
    label: 'East China',
    value: 'east',
    children: [
      { label: 'Shanghai', value: 'shanghai' },
      { label: 'Hangzhou', value: 'hangzhou' },
    ],
  },
]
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
    <c-cascader v-model="value" :options="options" clearable v-bind="__demoState"></c-cascader>
  </c-space>
</template>
