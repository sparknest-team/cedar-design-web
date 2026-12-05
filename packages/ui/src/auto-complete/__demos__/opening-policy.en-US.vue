<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
const allowEmpty = ref(false)
const filter = ref(true)
const shouldOpen = (text: string) => allowEmpty.value || text.length >= 2
const options = ['Cedar', 'Maple', 'Vue']
</script>
<template>
  <c-space direction="column" size="md">
    <c-checkbox v-model="allowEmpty"> Allow opening with empty input</c-checkbox>
    <c-checkbox v-model="filter"> Filter suggestions by input</c-checkbox>
    <c-auto-complete
      v-model="value"
      :options="options"
      :filter-option="filter"
      :should-open="shouldOpen"
      placeholder="Type two characters to open by default"
    />
    <p>Opening conditions are separate from filtering. If there are no matches, the menu stays closed.</p>
  </c-space>
</template>
