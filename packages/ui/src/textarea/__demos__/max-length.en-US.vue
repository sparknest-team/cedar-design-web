<template>
  <c-space direction="column" size="lg" fill>
    <p>
      Length measured in UTF-16 code units. Try entering 123456789😀Z, Keep default truncation 123456789, Keep together
      emoji.
    </p>
    <c-textarea
      v-model="limited"
      placeholder="exceeds 10 characters are truncated"
      :max-length="10"
      clearable
      show-word-limit
    />
    <c-textarea
      v-model="errorOnly"
      placeholder="exceeds 10 characters: retain input and show an error"
      :max-length="{ length: 10, errorOnly: true }"
      clearable
      show-word-limit
    />
  </c-space>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const limited = ref('')
const errorOnly = ref('Keep characters beyond the limit.')
</script>
