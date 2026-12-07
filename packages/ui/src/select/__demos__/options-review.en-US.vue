<script setup lang="ts">
import { ref, watch } from 'vue'

const multiple = ref(true)
const filterable = ref(true)
const disabled = ref(false)
const value = ref<string | string[] | undefined>([])
watch(multiple, (next) => {
  value.value = next ? [] : undefined
})
</script>
<template>
  <c-space direction="column">
    <c-space>
      <c-checkbox v-model="multiple">Multiple selection</c-checkbox>
      <c-checkbox v-model="filterable">Allow search</c-checkbox>
      <c-checkbox v-model="disabled">Disable engineering option</c-checkbox>
      <c-button @click="value = multiple ? [] : undefined">Clear selection</c-button>
    </c-space>
    <c-select
      v-model="value"
      :multiple="multiple"
      :filterable="filterable"
      clearable
      placeholder="Child component options"
      :style="{ width: '280px' }"
    >
      <c-optgroup label="Engineering group">
        <template #label><c-tag>Engineering group slot</c-tag></template>
        <c-option value="dev" label="Engineering" :disabled="disabled" :tag-props="{ size: 'sm' }" :index="0">
          <template #default="{ selected }"
            ><c-tag>{{ selected ? 'Engineering selected' : 'Select Engineering' }}</c-tag></template
          >
          <template #icon><c-tag>Icon</c-tag></template>
          <template #suffix><c-tag>Suffix</c-tag></template>
        </c-option>
      </c-optgroup>
    </c-select>
    <p role="status">Current value: {{ JSON.stringify(value) }}</p>
  </c-space>
</template>
