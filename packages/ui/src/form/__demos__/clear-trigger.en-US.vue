<script setup lang="ts">
import { reactive, ref } from 'vue'

const model = reactive({ keyword: 'Cedar' })
const formRef = ref()
</script>

<template>
  <c-form ref="formRef" :model="model" layout="vertical" style="max-width: 360px">
    <c-form-item
      field="keyword"
      label="Keyword"
      :rules="[{ required: true, message: 'Enter a keyword' }]"
      validate-trigger="clear"
    >
      <c-input v-model="model.keyword" clearable placeholder="Validate immediately after clearing" />
    </c-form-item>
    <c-button @click="formRef?.resetFields()">Reset</c-button>
  </c-form>
</template>
