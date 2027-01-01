<script setup lang="ts">
import { ref } from 'vue'
import type { PeopleSelectOption, PeopleSelectProps } from '@cedar-design/ui-vue'

type PeopleOptionsLoader = Extract<PeopleSelectProps['options'], (...args: any[]) => any>

const personId = ref<string | null>('alice')
const personIds = ref<string[]>(['alice', 'bob'])
const people: readonly PeopleSelectOption[] = [
  { value: 'alice', label: 'Alice' },
  { value: 'bob', label: 'Bob' },
  { value: 'carol', label: 'Carol' },
  { value: 'david', label: 'David', disabled: true },
]
const loadPeople: PeopleOptionsLoader = async (query, { signal }) => {
  await new Promise<void>((resolve) => setTimeout(resolve, 200))
  if (signal.aborted) {
    return []
  }
  return people.filter((person) => person.label.toLowerCase().includes(query.toLowerCase()))
}
</script>

<template>
  <c-space direction="column">
    <p>Single person</p>
    <c-people-select v-model="personId" :options="people" clearable :empty-value="null" />
    <p>Multiple people (async search)</p>
    <c-people-select v-model="personIds" :options="loadPeople" multiple clearable />
    <p role="status">IDs: {{ personIds.join(', ') || '—' }}</p>
    <c-people-select v-model="personIds" :options="people" multiple read-pretty />
  </c-space>
</template>
