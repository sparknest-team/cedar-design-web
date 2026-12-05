<template>
  <c-space direction="column" size="md">
    <c-alert type="info" :show-icon="false">
      Dialog column candidates come from <code>columnSource.search</code> Remote search. When a cached column is missing
      locally, use <code>columnSource.resolve</code> Display multiple saved values. The remote API returns only
      dataIndex, title and group information.
    </c-alert>

    <div class="demo-toolbar">
      <c-button status="secondary" size="sm" @click="open">Remote column management</c-button>
      <c-link @click="resetToDefault">Restore default local columns</c-link>
    </div>

    <c-table v-model:columns="columns" :data="data" :pagination="false" size="xs" />
    <c-table-column-manager v-bind="managerProps" />
  </c-space>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useTableColumnManager } from '@cedar-design/ui-vue'
import type { ColumnDefinition, ColumnDefinitionSource, ManagedTableColumn } from '@cedar-design/ui-vue'

const defaultColumns: ManagedTableColumn[] = [
  { dataIndex: 'id', title: 'ID', width: 100, fixed: 'left', manager: { required: true } },
  { dataIndex: 'name', title: 'Name', minWidth: 180 },
]

// Simulated server-side field catalog.
const remoteFields: Array<ColumnDefinition & { group?: string }> = [
  { dataIndex: 'id', title: 'ID', group: 'Basic information' },
  { dataIndex: 'name', title: 'Name', group: 'Basic information' },
  { dataIndex: 'owner', title: 'Owner', group: 'Basic information' },
  { dataIndex: 'remoteConfig1', title: 'Remote configuration 1', group: 'Remote configuration' },
  { dataIndex: 'remoteConfig2', title: 'Remote configuration 2', group: 'Remote configuration' },
  { dataIndex: 'remoteStatus', title: 'Remote state', group: 'Remote configuration' },
]

const wait = (duration: number) => new Promise((resolve) => setTimeout(resolve, duration))
const groupDefinitions = (items: typeof remoteFields) =>
  [...new Set(items.map((item) => item.group ?? 'Other'))].map((group) => ({
    key: group,
    title: group,
    children: items
      .filter((item) => (item.group ?? 'Other') === group)
      .map(({ group: _group, ...definition }) => definition),
  }))

const columnSource: ColumnDefinitionSource = {
  async search({ keyword }) {
    await wait(300)
    const normalized = keyword.trim().toLowerCase()
    const matched = normalized
      ? remoteFields.filter(
          (item) => item.title.toLowerCase().includes(normalized) || item.dataIndex.toLowerCase().includes(normalized),
        )
      : remoteFields
    return { items: groupDefinitions(matched), total: matched.length }
  },
  async resolve(dataIndexes) {
    await wait(200)
    const keys = new Set(dataIndexes)
    return remoteFields.filter((item) => keys.has(item.dataIndex)).map(({ group: _group, ...item }) => item)
  },
}

const { columns, managerProps, open, restore, resetToDefault } = useTableColumnManager({
  defaultColumns,
  columnSource,
  columnDefaults: { width: 140, ellipsis: true },
  createColumn: (definition) =>
    definition.dataIndex === 'remoteStatus'
      ? { dataIndex: definition.dataIndex, title: definition.title, width: 110 }
      : { dataIndex: definition.dataIndex, title: definition.title },
})

onMounted(async () => {
  // The simulated cache contains a column missing from local defaultColumns remote columns in.
  await restore({
    version: 2,
    items: [{ dataIndex: 'id', fixed: 'left' }, { dataIndex: 'name' }, { dataIndex: 'remoteConfig2' }],
  })
})

const data = ref([
  {
    id: 'T-001',
    name: 'Remote field example',
    owner: 'Alex Zhang',
    remoteConfig1: 'Configuration A',
    remoteConfig2: 'Configuration B',
    remoteStatus: 'Synced',
  },
])
</script>

<style scoped>
.demo-toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
}
</style>
