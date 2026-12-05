<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string | number | boolean | null>('email')
const options = [
  { label: 'Email', value: 'email' },
  { label: 'Read only', value: 'locked', readonly: true },
  { label: 'Disabled', value: 'disabled', disabled: true },
  { label: 'SMS', value: 'sms' },
]
</script>
<template>
  <section class="radio-demo">
    <p>Tab End jump to the first or last item. Read-only items receive focus without changing selection.</p>
    <c-radio-group v-model="value" :options="options" aria-label="Notification channel" />
    <p>Current value: {{ value }}</p>
    <c-button @click="value = null">Clear</c-button>
  </section>
</template>
<style scoped>
.radio-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.radio-demo p {
  margin: 0;
}
</style>
