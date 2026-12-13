<script setup lang="ts">
import { ref } from 'vue'
import { Notification } from '@cedar-design/ui-vue'

const statuses = ['default', 'info', 'success', 'warning', 'danger'] as const
const variants = ['default', 'standard', 'text', 'outline', 'tonal'] as const
const status = ref<(typeof statuses)[number]>('default')
const variant = ref<(typeof variants)[number]>('standard')

function showNotification() {
  const method = status.value === 'danger' ? 'error' : status.value
  Notification[method]({
    id: 'appearance',
    status: status.value,
    variant: variant.value,
    title: '文件同步',
    content: '查看本次同步详情。',
    closable: true,
    closeButtonAriaLabel: '关闭通知',
  })
}
</script>

<template>
  <c-space direction="column">
    <c-form-item label="状态">
      <c-radio-group v-model="status" aria-label="状态" :options="statuses.map((value) => ({ label: value, value }))" />
    </c-form-item>
    <c-form-item label="变体">
      <c-radio-group
        v-model="variant"
        aria-label="变体"
        :options="variants.map((value) => ({ label: value, value }))"
      />
    </c-form-item>
    <c-button @click="showNotification">显示通知</c-button>
  </c-space>
</template>
