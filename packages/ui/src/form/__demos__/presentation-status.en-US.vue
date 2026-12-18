<script setup lang="ts">
import { ref } from 'vue'
import type { FormItemValidateStatus } from '@cedar-design/ui-vue'

const status = ref<FormItemValidateStatus>('warning')
const statuses: FormItemValidateStatus[] = ['success', 'warning', 'danger', 'validating']
</script>

<template>
  <div class="status-demo">
    <c-space wrap>
      <c-button v-for="item in statuses" :key="item" @click="status = item">{{ item }}</c-button>
    </c-space>
    <c-form layout="vertical">
      <c-form-item
        label="Display state"
        feedback
        :validate-status="status"
        help="Explicit status changes the appearance independently of validation."
      >
        <c-input placeholder="Toggle the state above" />
      </c-form-item>
    </c-form>
  </div>
</template>

<style scoped>
.status-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
