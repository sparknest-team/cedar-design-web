<script setup>
import { ref } from 'vue'

const control = ref()
const value = ref(false)
const selected = ref([0])
</script>
<template>
  <c-space direction="column">
    <p>Boolean models return booleans. Array models use value Identify option. Current value: {{ value }}</p>
    <c-checkbox ref="control" v-model="value">Enable notifications</c-checkbox>
    <c-space wrap>
      <c-button size="sm" @click="control?.toggle()">Toggle selection</c-button>
      <c-button size="sm" @click="control?.focus()">Focus</c-button>
      <c-button size="sm" @click="value = false">Reset</c-button>
    </c-space>
    <p>Array model: {{ selected }}</p>
    <c-checkbox v-model="selected" :value="0">Number 0</c-checkbox>
    <c-checkbox v-model="selected" :value="false">Boolean false</c-checkbox>
    <p>
      Read-only fields can receive focus. Disabled fields cannot be operated.; Enter/Space affects only the focused
      control.
    </p>
    <c-checkbox :default-value="true" readonly>Read only</c-checkbox>
    <c-checkbox :default-value="true" disabled>Disabled</c-checkbox>
  </c-space>
</template>
