<script setup lang="ts">
import { ref } from 'vue'
import type { MenuStrategy } from '@cedar-design/ui-vue'

const strategy = ref<MenuStrategy>('fixed')
const options = [
  {
    label: 'Action',
    children: [
      {
        label: 'Export',
        children: [
          { label: 'CSV', value: 'csv' },
          { label: 'JSON', value: 'json' },
        ],
      },
      { label: 'Copy', value: 'copy' },
    ],
  },
]
</script>

<template>
  <c-space direction="column">
    <c-radio-group
      v-model="strategy"
      variant="enclosed"
      size="sm"
      aria-label="Positioning strategy"
      :options="[
        { label: 'fixed', value: 'fixed' },
        { label: 'absolute', value: 'absolute' },
      ]"
    />
    <c-menu :strategy="strategy" :options="options" submenu-trigger="click">
      <c-button>Open third-level menu</c-button>
      <template #footer>
        <c-button variant="text" @click.stop="strategy = strategy === 'fixed' ? 'absolute' : 'fixed'">
          Toggle while expanded: {{ strategy }}
        </c-button>
      </template>
    </c-menu>
    <small
      >All levels inherit the same placement strategy. The mount container is set by popup-container Control
      separately.</small
    >
  </c-space>
</template>
