<template>
  <c-form :model="model">
    <c-form-item
      field="account"
      label="Account"
      feedback
      :validate-status="status"
      :help="status === 'danger' ? 'Enter an account and retry.' : undefined"
    >
      <c-input v-model="model.account" placeholder="Enter account" clearable />
    </c-form-item>
    <c-button status="primary" :loading="status === 'validating'" @click="validate">Simulate async validation</c-button>
  </c-form>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'

const model = reactive({ account: '' })
const status = ref<'validating' | 'success' | 'danger'>()
let request = 0
async function validate() {
  const current = ++request
  const value = model.account
  status.value = 'validating'
  await new Promise((resolve) => setTimeout(resolve, 500))
  if (current === request) status.value = value.trim() ? 'success' : 'danger'
}
</script>
