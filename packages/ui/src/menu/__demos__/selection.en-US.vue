<template>
  <c-space direction="column">
    <c-menu v-model="active" :options="options" @select="handleSelect">
      <c-button>{{ selectedLabel || 'Select an action' }}</c-button>
    </c-menu>
    <span>Current value: {{ active || '-' }}, Recently selected: {{ selectedLabel || '-' }}</span>
  </c-space>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const active = ref('edit')
const selectedLabel = ref('Edit')
const options = [
  { label: 'Edit', value: 'edit' },
  { label: 'Copy', value: 'copy' },
  { label: 'Remove', value: 'delete' },
]

const handleSelect = (_value: unknown, option: { label?: string | number }) => {
  selectedLabel.value = String(option.label ?? '')
}
</script>
