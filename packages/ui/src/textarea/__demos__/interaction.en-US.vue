<template>
  <c-space direction="column" size="lg" fill>
    <c-textarea
      v-model="value"
      clearable
      placeholder="Type, insert a line break and leave the field to see the events."
      @input="record('input', $event)"
      @change="record('change', $event)"
      @keydown="record('keydown')"
      @clear="record('clear')"
      @blur="record('blur')"
    />
    <span>Recent events: {{ latest || '-' }}</span>
  </c-space>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref('Cedar')
const latest = ref('')

const record = (name: string, value?: string) => {
  latest.value = value === undefined ? name : `${name}: ${value}`
}
</script>
