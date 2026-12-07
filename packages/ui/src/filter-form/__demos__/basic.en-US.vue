<template>
  <c-filter-form v-model="filter" v-model:collapsed="collapsed" :fields="fields" :rules="rules">
    <template #actions>
      <c-button variant="outline" :elevation="false" @click="reset">Reset</c-button>
      <c-button status="primary" :elevation="false" @click="search">Search</c-button>
    </template>
  </c-filter-form>
  <pre class="demo-filter-json">{{ filter }}</pre>
  <p role="status">{{ result }}</p>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Cascader, DateRange, Input, Select, type FilterFormField } from '@cedar-design/ui-vue'

const collapsed = ref(true)
const result = ref('No search yet')
const filter = ref<Record<string, unknown>>({
  region: undefined,
  status: undefined,
  keyword: '',
  timeRange: undefined,
})

const options = {
  status: [
    { label: 'Pending', value: 'pending' },
    { label: 'Active', value: 'doing' },
    { label: 'Completed', value: 'done' },
  ],
  owner: [
    { label: 'Alex Zhang', value: 'zhang' },
    { label: 'Sam Lee', value: 'li' },
  ],
}

const rules = {
  keyword: [{ maxLength: 50, message: 'At most 50 characters' }],
}

const fields: FilterFormField[] = [
  {
    component: Cascader,
    field: 'region',
    label: 'Region',
    props: {
      clearable: true,
      placeholder: 'Select a region',
      pathMode: true,
      variant: 'outline',
      options: [
        {
          value: 'beijing',
          label: 'Beijing',
          children: [
            { value: 'chaoyang', label: 'Chaoyang' },
            { value: 'haidian', label: 'Haidian' },
          ],
        },
        {
          value: 'shanghai',
          label: 'Shanghai',
          children: [{ value: 'huangpu', label: 'Huangpu' }],
        },
      ],
    },
  },
  {
    component: Select,
    field: 'status',
    label: 'Status',
    props: { variant: 'outline', clearable: true, placeholder: 'All', options: options.status },
  },
  {
    component: Select,
    field: 'owner',
    label: 'Owner',
    props: { variant: 'outline', clearable: true, placeholder: 'All', options: options.owner },
  },
  {
    component: Input,
    field: 'keyword',
    label: 'Keyword',
    autoEmitChange: false,
    props: { variant: 'outline', clearable: true, placeholder: 'Enter or blur triggers' },
  },
  {
    component: DateRange,
    field: 'timeRange',
    label: 'Time range',
    gridItemProps: { span: 2 },
    props: { variant: 'outline', valueFormat: 'timestamp', clearable: true, showTime: true },
  },
]

function search() {
  result.value = `Search criteria: ${JSON.stringify(filter.value)}`
}

function reset() {
  result.value = 'Reset'
  filter.value = {
    region: undefined,
    status: undefined,
    keyword: '',
    timeRange: undefined,
  }
}
</script>

<style scoped>
.demo-filter-json {
  margin-top: 16px;
  padding: 12px 16px;
  border-radius: 4px;
  background: var(--c-sys-color-surface-muted);
  color: var(--c-sys-color-content-secondary);
  font-size: 12px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-all;
}
</style>
