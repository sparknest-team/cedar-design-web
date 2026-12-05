<template>
  <c-space direction="column">
    <c-button @click="large = !large">Change size</c-button>
    <c-config-provider :size="large ? 'lg' : 'sm'">
      <c-space>
        <c-input placeholder="Inherit global size" />
        <c-button>Inherit size</c-button>
      </c-space>
    </c-config-provider>
    <p role="status">Current size: {{ large ? 'lg' : 'sm' }}</p>
  </c-space>
</template>
<script lang="ts" setup>
import { ref } from 'vue'

const large = ref(false)
</script>
