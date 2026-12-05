<script setup lang="ts">
import { ref } from 'vue'

const location = ref({ longitude: 116.397, latitude: 39.908, address: 'Beijing example location' })
function reset() {
  location.value = { longitude: 116.397, latitude: 39.908, address: 'Beijing example location' }
}
</script>
<template>
  <c-space direction="column">
    <p>
      Map unavailable SDK shows a fallback without requesting location permission or making network requests. Buttons
      update a local position model.
    </p>
    <c-space wrap>
      <c-button @click="location = { longitude: 121.4737, latitude: 31.2304, address: 'Shanghai example location' }"
        >Use Shanghai example location</c-button
      >
      <c-button @click="reset">Reset position</c-button>
    </c-space>
    <p role="status">Current location: {{ location.address }} ({{ location.longitude }}, {{ location.latitude }})</p>
    <c-map v-model="location" map-type="amaps" style="height: 300px" />
  </c-space>
</template>
