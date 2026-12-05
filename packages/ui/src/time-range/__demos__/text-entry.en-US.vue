<script setup>
import { ref } from 'vue'

const value = ref(['09:00', '10:00'])
const editable = ref(true)
</script>

<template>
  <c-space direction="column" :size="12" style="width: 100%">
    <c-checkbox v-model="editable"> Allow typing</c-checkbox>
    <p>Press Enter or leave the field to submit, Esc to undo. Valid range: 08:00–18:00.</p>
    <c-time-range v-model="value" :input-editable="editable" format="HH:mm" min="08:00" max="18:00" clearable />
    <span>{{ value }}</span>
  </c-space>
</template>
