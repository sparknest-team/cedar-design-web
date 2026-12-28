<script setup>
import { computed, ref } from 'vue'

const original = () => [
  { key: '01', name: 'Inspect showroom equipment', department: 'Operations department', status: 'Pending' },
  { key: '02', name: 'Verify website interactions', department: 'Engineering', status: 'Active' },
  { key: '03', name: 'Brand asset review', department: 'Design', status: 'Pending' },
  { key: '04', name: 'Review mobile experience', department: 'Engineering', status: 'Completed' },
  { key: '05', name: 'Room equipment maintenance', department: 'Operations department', status: 'Active' },
]
const rows = ref(original())
const keyword = ref('')
const status = ref('All')
const applied = ref({ keyword: '', status: 'All' })
const message = ref('Shows all tasks. Enter filters and click Search.')
const options = ['All', 'Pending', 'Active', 'Completed'].map((value) => ({
  value,
  label: value,
}))
const filtered = computed(() =>
  rows.value.filter(
    (row) =>
      (!applied.value.keyword || `${row.name} ${row.department}`.includes(applied.value.keyword)) &&
      (applied.value.status === 'All' || row.status === applied.value.status),
  ),
)
const completed = computed(() => rows.value.filter((row) => row.status === 'Completed').length)
const columns = [
  { title: 'Task', dataIndex: 'name' },
  { title: 'Department', dataIndex: 'department' },
  { title: 'Status', dataIndex: 'status' },
  { title: 'Action', slotName: 'action' },
]
function search() {
  applied.value = { keyword: keyword.value.trim(), status: status.value }
  message.value = `Search complete. Matches: ${filtered.value.length} tasks.`
}
function clear() {
  keyword.value = ''
  status.value = 'All'
  applied.value = { keyword: '', status: 'All' }
  message.value = 'Filters cleared.'
}
function finish(row) {
  row.status = 'Completed'
  message.value = `Completed“${row.name}”, Counts and list synchronized.`
}
function reset() {
  rows.value = original()
  clear()
  message.value = 'Tasks and filters restored. Try again.'
}
</script>
<template>
  <section class="task-workbench" aria-label="Linked inspection tasks">
    <div class="task-workbench__metrics">
      <span
        >All <strong>{{ rows.length }}</strong></span
      ><span
        >Completed <strong>{{ completed }}</strong></span
      ><span
        >Current result <strong>{{ filtered.length }}</strong></span
      >
    </div>
    <c-form :model="applied" layout="vertical" @submit="search">
      <c-form-item label="Search tasks or departments"
        ><c-input v-model="keyword" edit-mode="direct" placeholder="Search tasks or departments" clearable
      /></c-form-item>
      <c-form-item label="Task status"><c-select v-model="status" :options="options" edit-mode="direct" /></c-form-item>
      <c-space wrap
        ><c-button html-type="submit" status="primary">Search tasks</c-button
        ><c-button @click="clear">Clear filters</c-button><c-button @click="reset">Restore all tasks</c-button></c-space
      >
    </c-form>
    <p role="status" aria-live="polite">{{ message }}</p>
    <c-table :columns="columns" :data="filtered" :pagination="false"
      ><template #action="{ record }"
        ><c-button :disabled="record.status === 'Completed'" :aria-label="`Done ${record.name}`" @click="finish(record)"
          >Done</c-button
        ></template
      ></c-table
    >
    <p v-if="!filtered.length">No matching tasks. Change the keyword or clear the filters.</p>
    <small
      >Search Operations, complete a task, then filter by status. Both counts and results use the same local
      tasks.</small
    >
  </section>
</template>
<style scoped>
.task-workbench {
  min-width: 0;
  width: 100%;
}
.task-workbench__metrics {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
}
.task-workbench__metrics > span {
  padding: 12px 16px;
  background: var(--c-sys-color-surface-muted);
  border-radius: 8px;
}
.task-workbench__metrics strong {
  margin-left: 8px;
  color: var(--c-sys-color-action-primary);
}
.task-workbench small {
  display: block;
  margin-top: 8px;
  color: var(--c-sys-color-content-secondary);
}
</style>
