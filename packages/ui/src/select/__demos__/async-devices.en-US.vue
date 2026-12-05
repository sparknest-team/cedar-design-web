<script setup lang="ts">
import { ref } from 'vue'

const value = ref([2])
const options = ref<{ id: number; name: string; disabled?: boolean }[]>([])
const loading = ref(false)
async function load() {
  loading.value = true
  try {
    options.value = await Promise.resolve(
      Array.from({ length: 200 }, (_, index) => ({
        id: index + 1,
        name: `Device ${index + 1}`,
        disabled: index === 3,
      })),
    )
  } finally {
    loading.value = false
  }
}
</script>
<template>
  <c-space direction="column" :size="16">
    <c-button @click="load">Load devices</c-button>
    <c-select
      v-model="value"
      :options="options"
      :loading="loading"
      :field-names="{ label: 'name', value: 'id' }"
      :virtual-list-props="{ height: 180 }"
      :limit="3"
      multiple
      filterable
      clearable
      placeholder="Choose up to three devices"
    />
    <p>Committed value ID: {{ value }}.Displayed before loading ID, Show the name after loading.</p>
  </c-space>
</template>
