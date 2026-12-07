<template>
  <c-space direction="column" size="lg">
    <c-select
      multiple
      :default-value="['urgent', 'high', 'medium', 'low', 'custom', 'outline']"
      :style="{ width: '520px' }"
      placeholder="Please select ..."
      :options="colorOptions"
    />
    <c-select
      multiple
      :default-value="['long']"
      :style="{ width: '320px' }"
      placeholder="Please select ..."
      :options="widthOptions"
    />
  </c-space>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  setup() {
    const colorOptions = [
      { value: 'urgent', label: 'Urgent', tagProps: { color: 'red' } },
      { value: 'high', label: 'High', tagProps: { status: 'danger' } },
      { value: 'medium', label: 'Medium', tagProps: { status: 'warning' } },
      { value: 'low', label: 'Low', tagProps: { status: 'success' } },
      { value: 'custom', label: 'Custom color', tagProps: { color: '#165DFF' } },
      {
        value: 'outline',
        label: 'Outline',
        tagProps: { variant: 'outline', status: 'primary' },
      },
    ]

    const widthOptions = [
      {
        value: 'long',
        label: 'This long option label demonstrates Tag Truncate at maximum width',
        tagProps: {
          nowrap: true,
          style: { maxWidth: '160px' },
        },
      },
      { value: 'short', label: 'Short label' },
    ]

    return {
      colorOptions,
      widthOptions,
    }
  },
})
</script>
