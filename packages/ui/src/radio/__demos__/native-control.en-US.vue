<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string | number | boolean | null>('email')
</script>
<template>
  <section class="native-radio-demo">
    <p>Icons and native input attributes</p>
    <c-radio-group v-model="value" name="channel" aria-label="Notification channel">
      <c-radio value="email" :icon-size="24" checked-color="rebeccapurple" id="radio-email">
        <template #checked-icon><span aria-hidden="true">●</span></template>
        <template #unchecked-icon><span aria-hidden="true">○</span></template>
        Email
      </c-radio>
      <c-radio value="sms">SMS</c-radio>
      <c-radio value="readonly" readonly>Read only</c-radio>
    </c-radio-group>
    <p>Current value: {{ value }}</p>
  </section>
</template>
<style scoped>
.native-radio-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.native-radio-demo p {
  margin: 0;
}
</style>
