<template>
  <c-radio-group
    v-model="mode"
    variant="enclosed"
    size="sm"
    aria-label="日历视图"
    :options="[
      { label: '月视图', value: 'month' },
      { label: '年视图', value: 'year' },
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
