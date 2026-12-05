<template>
  <c-filter-form v-model="filter" :fields="fields" :field-map="fieldMap" :collapsible="false" />
  <pre>{{ filter }}</pre>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Input, Select, type FilterFormField, type FilterFormFieldMap } from '@cedar-design/ui-vue'

const filter = ref<Record<string, unknown>>({ keyword: '', status: undefined })
const fieldMap: FilterFormFieldMap = {
  input: Input,
  select: { component: Select, defaultProps: { clearable: true, placeholder: 'All' } },
}
const fields: FilterFormField[] = [
  { field: 'keyword', label: 'Keyword', component: 'input', props: { clearable: true } },
  {
    field: 'status',
    label: 'Status',
    component: 'select',
    props: {
      options: [
        { label: 'Active', value: 'enabled' },
        { label: 'Deactivate', value: 'disabled' },
      ],
    },
  },
]
</script>
