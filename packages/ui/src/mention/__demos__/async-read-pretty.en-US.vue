<script setup lang="ts">
import { ref } from 'vue'

const inlineCopy = {
  edit: 'Edit',
  read: 'Read',
}

const content = ref('Contact @[shuai.meng]')
const readPretty = ref(false)
const people = [
  { value: 'xiaoming', label: 'Alex' },
  { value: 'lisi', label: 'Sam Lee' },
]

// Initialize ID gets its name from application data. Selected search results are cached in this instance.
const fallbackOption = (value: string | number | boolean) =>
  value === 'shuai.meng' ? { value, label: 'Shuai Meng' } : undefined

const searchPeople = (query: string, { signal }: { signal: AbortSignal }) =>
  new Promise<typeof people>((resolve) => {
    const finish = () => {
      signal.removeEventListener('abort', cancel)
      const keyword = query.toLowerCase()
      resolve(people.filter((person) => person.value.includes(keyword) || person.label.includes(query)))
    }
    const timer = setTimeout(finish, 500)
    const cancel = () => {
      clearTimeout(timer)
      resolve([])
    }
    if (signal.aborted) cancel()
    else signal.addEventListener('abort', cancel, { once: true })
  })
</script>

<template>
  <c-space direction="column" style="width: 100%" :size="12" data-demo="async-read-pretty">
    <p>Select @xiaoming, search @lisi, then switch to reading mode.</p>
    <c-mention
      v-model="content"
      atomic
      type="textarea"
      :options="searchPeople"
      :fallback-option="fallbackOption"
      :read-pretty="readPretty"
      aria-label="Asynchronous mentions"
    />
    <c-button @click="readPretty = !readPretty">{{ readPretty ? inlineCopy.edit : inlineCopy.read }}</c-button>
    <div>
      Model：<code data-mention-model>{{ content }}</code>
    </div>
  </c-space>
</template>
