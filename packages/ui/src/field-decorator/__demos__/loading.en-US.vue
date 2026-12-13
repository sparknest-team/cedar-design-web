<script setup lang="ts">
import { ref } from 'vue'

const busy = ref(true)
const mode = ref<'default' | 'line'>('line')
const text = ref('Editable while loading')
</script>
<template>
  <c-space direction="column" :size="16">
    <c-space><c-switch v-model="busy" />Loading</c-space>
    <c-radio-group v-model="mode" :options="['default', 'line']" variant="enclosed" aria-label="Field loading layout" />
    <c-form layout="vertical">
      <c-form-item label="Item"><c-input v-model="text" :loading="busy" :loading-mode="mode" /></c-form-item>
      <c-form-item label="Multiline text"
        ><c-textarea v-model="text" :loading="busy" :loading-mode="mode"
      /></c-form-item>
      <c-form-item label="Select"
        ><c-select edit-mode="direct" :options="[{ label: 'Item', value: 'a' }]" :loading="busy" :loading-mode="mode"
      /></c-form-item>
      <c-form-item label="Date"><c-date edit-mode="direct" :loading="busy" :loading-mode="mode" /></c-form-item>
    </c-form>
    <p>
      The loading state uses the same FieldDecorator controls appearance independently. To disable interaction, set
      disabled or readonly.
    </p>
  </c-space>
</template>
