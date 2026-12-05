<script setup lang="ts">
import { reactive, ref } from 'vue'

const model = reactive({ quantity: 2, editable: 3 })
const disabled = ref(false)
const readonly = ref(false)
</script>
<template>
  <div class="number-demo">
    <c-checkbox v-model="disabled">Disable form</c-checkbox>
    <c-checkbox v-model="readonly">Read-only form</c-checkbox>
    <c-form :model="model" :disabled="disabled" :readonly="readonly" size="lg">
      <c-form-item field="quantity" label="Inherited state">
        <c-input-number v-model="model.quantity" clearable />
      </c-form-item>
      <c-form-item field="editable" label="Explicit override">
        <c-input-number v-model="model.editable" :disabled="false" :readonly="false" size="sm" />
      </c-form-item>
    </c-form>
  </div>
</template>
<style scoped>
.number-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
