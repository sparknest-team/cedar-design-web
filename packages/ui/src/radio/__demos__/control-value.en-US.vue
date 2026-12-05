<script setup>
import { ref } from 'vue'

const control = ref()
const value = ref(null)
</script>
<template>
  <c-space direction="column">
    <p>null means unselected. Selecting the same item again keeps it selected. Current value: {{ value }}</p>
    <c-radio ref="control" v-model="value" :value="false">Select false Item</c-radio>
    <c-space wrap>
      <c-button size="sm" @click="control?.select()">Selected</c-button>
      <c-button size="sm" @click="control?.focus()">Focus</c-button>
      <c-button size="sm" @click="value = null">Reset</c-button>
    </c-space>

    <p>
      Read-only fields can receive focus. Disabled fields cannot be operated.; Enter/Space affects only the focused
      control.
    </p>
    <c-radio :default-value="true" readonly>Read only</c-radio>
    <c-radio :default-value="true" disabled>Disabled</c-radio>
  </c-space>
</template>
