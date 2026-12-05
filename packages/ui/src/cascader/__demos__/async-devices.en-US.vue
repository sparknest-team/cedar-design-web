<script setup lang="ts">
import { ref } from 'vue'

const value = ref(['factory', 'device-2'])
const options = ref<Record<string, unknown>[]>([])
const loading = ref(false)
async function load() {
  loading.value = true
  try {
    options.value = await Promise.resolve([
      {
        id: 'factory',
        name: 'Factory',
        nodes: [
          { id: 'device-1', name: 'Device one' },
          { id: 'device-2', name: 'Device two' },
          { id: 'device-3', name: 'Unavailable device', disabled: true },
        ],
      },
    ])
  } finally {
    loading.value = false
  }
}
</script>
<template>
  <c-space direction="column" :size="16">
    <c-button @click="load">Load device tree</c-button>
    <c-cascader
      v-model="value"
      :options="options"
      :loading="loading"
      path-mode
      filterable
      clearable
      :field-names="{ label: 'name', value: 'id', children: 'nodes' }"
      placeholder="Choose a device path"
    />
    <p>Submitted path: {{ value }}.Labels and ID separately. The selected label appears after loading.</p>
  </c-space>
</template>
