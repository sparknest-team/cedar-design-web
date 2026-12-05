<script setup>
import { ref } from 'vue'

const code = ref('')
</script>
<template>
  <div class="verification-demo">
    <c-verification-code v-model="code" aria-label="verification code" />
    <p>Current value: {{ code || 'No input' }}</p>
  </div>
</template>
<style scoped>
.verification-demo {
  max-width: 420px;
}
</style>
