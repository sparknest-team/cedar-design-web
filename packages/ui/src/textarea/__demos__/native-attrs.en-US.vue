<template>
  <label for="feedback">Feedback</label>
  <c-textarea
    v-model="value"
    aria-label="Feedback"
    :rows="4"
    id="feedback"
    name="feedback"
    autocomplete="off"
    aria-describedby="feedback-help"
  />
  <p id="feedback-help">Do not enter passwords or other sensitive information.</p>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref('')
</script>
