<template>
  <c-radio-group
    v-model="mode"
    variant="enclosed"
    size="sm"
    aria-label="Calendar view"
    :options="[
      { label: 'Month view', value: 'month' },
      { label: 'Year view', value: 'year' },
    ]"
  />
  <c-calendar v-model="value" class="calendar-demo" :mode="mode" :modes="['month', 'year']" />
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref(new Date())
const mode = ref<'month' | 'year'>('month')
</script>

<style scoped>
.calendar-demo {
  margin-top: 12px;
}
</style>
