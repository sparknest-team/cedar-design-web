<template>
  <c-calendar v-model="value">
    <template #header="{ year, month }">
      <span class="custom-title">{{ year }} year {{ month }} Monthly work calendar</span>
    </template>
  </c-calendar>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref(new Date())
</script>

<style scoped>
.custom-title {
  margin: 0 8px;
  color: var(--c-sys-color-content-primary);
  font-weight: 600;
}
</style>
