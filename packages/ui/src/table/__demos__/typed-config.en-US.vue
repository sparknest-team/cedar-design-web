<script setup lang="ts">
import { computed, ref } from 'vue'
import { defineTableConfig } from '@cedar-design/ui-vue'

interface User {
  id: string
  name: string
  age: number
  profile: { city: string }
}
const rows = ref<User[]>([
  { id: 'alice', name: 'Alice', age: 28, profile: { city: 'Hangzhou' } },
  { id: 'bob', name: 'Bob', age: 16, profile: { city: 'Ningbo' } },
])
const config = computed(() =>
  defineTableConfig<User>({
    rowKey: 'id',
    data: rows.value,
    pagination: false,
    columns: [
      { title: 'Name', dataIndex: 'name', render: ({ record }) => record.name.toUpperCase() },
      { title: 'City', dataIndex: 'profile.city' },
      {
        title: 'Age',
        dataIndex: 'age',
        sortable: {
          sortDirections: ['ascend', 'descend'],
          sorter: (a, b, { direction }) => (a.age - b.age) * (direction === 'descend' ? -1 : 1),
        },
        filterable: {
          filters: [{ text: 'Adults only', value: 'adult' }],
          filter: (values, record) => !values.length || !values.includes('adult') || record.age >= 18,
        },
      },
    ],
  }),
)
function addRow() {
  if (rows.value.length < 3)
    rows.value = [...rows.value, { id: 'carol', name: 'Carol', age: 35, profile: { city: 'Shanghai' } }]
}
</script>
<template>
  <c-space direction="column" fill>
    <c-button :disabled="rows.length >= 3" @click="addRow">Add row</c-button>
    <c-table v-bind="config" />
    <p role="status">Business data: {{ rows.length }} rows. Sort or filter by age.</p>
  </c-space>
</template>
