<script setup lang="ts">
import { reactive as __demoReactive, ref } from 'vue'
import type { FormItemValidateStatus } from '@cedar-design/ui-vue'

const status = ref<FormItemValidateStatus>('warning')
const __demoState = __demoReactive({ disabled: false, readonly: false })
</script>
<template>
  <c-space direction="column" :size="16">
    <c-space wrap>
      <c-checkbox v-model="__demoState['disabled']">disabled</c-checkbox>
      <c-checkbox v-model="__demoState['readonly']">readonly</c-checkbox>
    </c-space>
    <c-form layout="vertical" v-bind="__demoState">
      <c-form-item
        label="Display state"
        feedback
        :validate-status="status"
        help="Explicit status changes the appearance independently of validation."
      >
        <c-input placeholder="Toggle the state above" />
      </c-form-item>
    </c-form>
  </c-space>
</template>
<style scoped>
.status-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
