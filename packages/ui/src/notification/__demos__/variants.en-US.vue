<script setup lang="ts">
import { ref } from 'vue'
import { Notification } from '@cedar-design/ui-vue'

const types = ['default', 'info', 'success', 'warning', 'error'] as const
const variants = ['default', 'standard', 'text', 'outline', 'tonal'] as const
const type = ref<(typeof types)[number]>('default')
const variant = ref<(typeof variants)[number]>('standard')

function showNotification() {
  Notification[type.value]({
    id: 'appearance',
    variant: variant.value,
    title: 'File sync',
    content: 'View the latest sync details.',
    closable: true,
    closeButtonAriaLabel: 'Close notification',
  })
}
</script>

<template>
  <c-space direction="column">
    <c-form-item label="Status">
      <c-radio-group v-model="type" aria-label="Status" :options="types.map((value) => ({ label: value, value }))" />
    </c-form-item>
    <c-form-item label="Variant">
      <c-radio-group
        v-model="variant"
        aria-label="Variant"
        :options="variants.map((value) => ({ label: value, value }))"
      />
    </c-form-item>
    <c-button @click="showNotification">Show notification</c-button>
  </c-space>
</template>
