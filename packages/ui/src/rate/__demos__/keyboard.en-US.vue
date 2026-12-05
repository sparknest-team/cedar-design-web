<script setup>
import { ref } from 'vue'

const score = ref(2.5)
</script>

<template>
  <c-space direction="column">
    <p>
      Tab focus. Arrow keys change the rating by half a point.; Home Reset to zero, End maximum score. Click the current
      score again to clear it.
    </p>
    <c-rate v-model="score" allow-half clearable aria-label="Service rating" />
    <span>Current rating: {{ score }}</span>
    <c-rate :default-value="3" readonly aria-label="Read-only rating" />
    <c-rate :default-value="3" disabled aria-label="Disable rating" />
  </c-space>
</template>
