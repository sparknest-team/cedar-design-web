<script setup lang="ts">
import { reactive, ref } from 'vue'

const content = ref('Contact @[shuai.meng] Follow up')
const fallbackContent = ref('')
const people = [{ value: 'xiaoming', label: 'Alex' }]
const names = reactive<Record<string, string>>({
  'shuai.meng': 'Shuai Meng',
  xiaoming: 'Alex',
})
const fallbackOption = (value: string | number | boolean) => ({
  value,
  label: names[String(value)] ?? String(value),
})
</script>

<template>
  <c-space direction="column" style="width: 100%" :size="12">
    <p>Type @ to select a person; Backspace removes a whole mention.</p>
    <c-mention
      v-model="content"
      atomic
      type="textarea"
      :options="people"
      :fallback-option="fallbackOption"
      aria-label="Atomic mentions"
    />
    <c-button @click="names['shuai.meng'] = 'Shuai Meng (updated)'">Update mock name</c-button>
    <pre>{{ content }}</pre>
    <p>Without options, type @xiaoming and press Enter to resolve the name.</p>
    <c-mention
      v-model="fallbackContent"
      atomic
      :options="[]"
      :fallback-option="fallbackOption"
      aria-label="Fallback only"
    />
    <pre>{{ fallbackContent }}</pre>
  </c-space>
</template>
