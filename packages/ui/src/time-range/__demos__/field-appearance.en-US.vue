<script setup>
import { ref } from 'vue'

const value = ref(['09:00', '18:00'])
const hint = ref(false)
const error = ref(false)
</script>

<template>
  <c-space direction="column" :size="12" style="width: 100%">
    <c-checkbox v-model="hint"> Floating hint</c-checkbox>
    <c-checkbox v-model="error"> Explicit error state</c-checkbox>
    <c-time-range
      v-model="value"
      format="HH:mm"
      variant="outline"
      :placeholder="['Start time', 'End time']"
      :hint="hint"
      :error="error"
      separator=" → "
    />
    <span>{{ value }}</span>
  </c-space>
</template>
