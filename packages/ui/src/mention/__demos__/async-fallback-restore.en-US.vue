<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

const inlineCopy = {
  edit: 'Edit',
  read: 'Read',
  loadingNames: 'Loading names…',
  namesLoaded: 'Names loaded',
}

const content = ref('Contact @[shuai.meng], @[xiaoming], @[lisi]')
const saved = ref(content.value)
const names = ref<Record<string, string>>({
  'shuai.meng': 'Shuai Meng',
  xiaoming: 'Alex',
  lisi: 'Sam Lee',
})
const generation = ref(0)
const readPretty = ref(false)
const loading = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

// fallback Reads the current data synchronously. If no match is found, returns undefined.
const fallbackOption = (value: string | number | boolean) => {
  const label = names.value[String(value)]
  return label === undefined ? undefined : { value, label }
}

function saveAndReload() {
  // This example saves in memory. In production, persist content.value, Press again ID Request name.
  saved.value = content.value
  if (timer) clearTimeout(timer)
  names.value = {}
  content.value = saved.value
  generation.value++ // Remount to reopen the saved data.
  loading.value = true
  timer = setTimeout(() => {
    names.value = { 'shuai.meng': 'Shuai Meng', xiaoming: 'Alex', lisi: 'Sam Lee' }
    loading.value = false
  }, 1500)
}

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <c-space direction="column" style="width: 100%" :size="12" data-demo="mention-async-fallback-restore">
    <p>Save and reload to resolve names asynchronously.</p>
    <c-mention
      :key="generation"
      v-model="content"
      atomic
      type="textarea"
      :options="[]"
      :fallback-option="fallbackOption"
      :read-pretty="readPretty"
      aria-label="Reinitialized mentions"
    />
    <c-space wrap>
      <c-button @click="saveAndReload">Save and reload</c-button>
      <c-button @click="readPretty = !readPretty">{{ readPretty ? inlineCopy.edit : inlineCopy.read }}</c-button>
    </c-space>
    <div role="status">
      {{ loading ? inlineCopy.loadingNames : inlineCopy.namesLoaded }}
    </div>
    <div>
      Saved value：<code data-saved-value>{{ saved }}</code>
    </div>
  </c-space>
</template>
