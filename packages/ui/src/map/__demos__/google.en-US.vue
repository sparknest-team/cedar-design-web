<script setup lang="ts">
import { ref } from 'vue'

const location = ref({ longitude: -0.1276, latitude: 51.5072, address: 'London sample location' })
</script>
<template>
  <c-space direction="column">
    <p>
      For international maps use is-international and map-type="google".Not configured SDK shows a fallback. Connect
      your own adapter and map service. The example stores no keys or token.
    </p>
    <c-map v-model="location" map-type="google" is-international style="height: 300px" />
    <p role="status">{{ location.address }}</p>
  </c-space>
</template>
