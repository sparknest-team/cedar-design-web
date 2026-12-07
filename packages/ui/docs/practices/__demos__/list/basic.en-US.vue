<script setup>
import { computed, onMounted, reactive, ref, toRef, watch } from 'vue'
import {
  Button as CButton,
  Card as CCard,
  Checkbox as CCheckbox,
  ConfigProvider as CConfigProvider,
  Date as CDate,
  Dialog as CDialog,
  cedarEnUS,
  Empty as CEmpty,
  Form as CForm,
  FormItem as CFormItem,
  Grid as CGrid,
  GridItem as CGridItem,
  Input as CInput,
  InputNumber as CInputNumber,
  Link as CLink,
  PageHeader as CPageHeader,
  Pagination as CPagination,
  Progress as CProgress,
  Select as CSelect,
  Space as CSpace,
  Statistic as CStatistic,
  Table as CTable,
  Tag as CTag,
  Textarea as CTextarea,
  TypographyParagraph as CTypographyParagraph,
} from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/style'

const day = (offset) => {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

const clone = (value) => JSON.parse(JSON.stringify(value))

function initialProjects() {
  return [
    ['Service portal upgrade', 'Product team', 'Engineering', 48000, 3, 5, 'High'],
    ['Brand refresh', 'Design team', 'Design', 26000, 0, 12, 'Normal'],
    ['Equipment inspection', 'Operations team', 'Operations', 18000, 2, -1, 'High'],
    ['Mobile usability review', 'Engineering team', 'Engineering', 12000, 4, -2, 'Normal'],
    ['Design asset inventory', 'Design team', 'Design', 8000, 3, 8, 'Normal'],
    ['Quarterly service review', 'Operations team', 'Operations', 6000, 0, 15, 'Normal'],
  ].map(([name, owner, category, budget, completed, due, priority], index) => ({
    key: `P-${1001 + index}`,
    name,
    owner,
    category,
    budget,
    priority,
    description: `${name} covers requirements, delivery and acceptance. Follow the checklist and record progress in the activity log.`,
    startDate: day(-8),
    dueDate: day(due),
    archived: false,
    tasks: ['Requirements', 'Planning', 'Delivery', 'Acceptance'].map((title, i) => ({
      key: `task-${i}`,
      title,
      done: i < completed,
    })),
    progress: completed * 25,
    status: completed === 4 ? 'Completed' : completed ? 'In progress' : 'Not started',
  }))
}

function projectError(project) {
  if (!project.name?.trim() || !project.owner?.trim()) return 'Enter a project name and an owner.'
  if (!Number.isFinite(Number(project.budget)) || Number(project.budget) < 0)
    return 'Budget must be a non-negative amount.'
  if (project.startDate && project.dueDate && project.startDate > project.dueDate)
    return 'The due date cannot precede the start date.'
  return ''
}

const storageKey = 'cedar-english-practices-v1'

const sample = reactive({
  rows: initialProjects(),
  favorites: [],
  activity: [],
  savedDraft: null,
  latest: null,
})

onMounted(() => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey))
    if (Array.isArray(saved?.rows) && Array.isArray(saved.activity) && Array.isArray(saved.favorites)) {
      Object.assign(sample, saved)
    }
  } catch {
    /* The demo also works with in-memory data. */
  }
  watch(
    sample,
    () => {
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(sample))
      } catch {
        /* Continue in memory if storage is unavailable. */
      }
    },
    { flush: 'sync' },
  )
})

const rows = toRef(sample, 'rows')

const favorites = toRef(sample, 'favorites')

const activity = toRef(sample, 'activity')

const savedDraft = toRef(sample, 'savedDraft')

const latest = toRef(sample, 'latest')

function record(project, text) {
  activity.value.unshift({
    key: `event-${Date.now()}-${activity.value.length}`,
    project,
    text,
    at: new Date().toISOString(),
  })
  activity.value = activity.value.slice(0, 100)
}

function saveProject(payload, id) {
  if (projectError(payload)) return null
  const fields = {
    name: payload.name.trim(),
    owner: payload.owner.trim(),
    category: payload.category,
    budget: Number(payload.budget),
    description: payload.description || '',
    priority: payload.priority || 'Normal',
    startDate: payload.startDate || '',
    dueDate: payload.dueDate || '',
  }
  let row = rows.value.find((item) => item.key === id)
  if (id && !row) return null
  if (row) {
    Object.assign(row, fields)
    record(row.key, `Updated project: ${row.name}`)
  } else {
    row = {
      ...fields,
      key: `P-${Math.max(1006, ...rows.value.map((item) => Number(item.key.slice(2)))) + 1}`,
      status: 'Not started',
      progress: 0,
      archived: false,
      tasks: ['Requirements', 'Planning', 'Delivery', 'Acceptance'].map((title, i) => ({
        key: `task-${i}`,
        title,
        done: false,
      })),
    }
    rows.value.unshift(row)
    latest.value = row.key
    record(row.key, `Created project: ${row.name}`)
  }
  return row
}

function deliverProject(row) {
  row.tasks.forEach((task) => {
    task.done = true
  })
  row.status = 'Completed'
  row.progress = 100
  record(row.key, `Project delivered: ${row.name}`)
}

function setArchived(ids, archived = true) {
  rows.value
    .filter((row) => ids.includes(row.key))
    .forEach((row) => {
      row.archived = archived
      record(row.key, `${archived ? 'Archived' : 'Restored'} project: ${row.name}`)
    })
}

function resetWorkspace() {
  rows.value = initialProjects()
  favorites.value = []
  savedDraft.value = null
  latest.value = null
  activity.value = []

  record('', 'Sample workspace restored')
}

const query = ref({
  keyword: '',
  status: 'All',
  category: 'All',
  archived: false,
  favorites: false,
})

const applied = ref({ ...query.value })

const current = ref(1)

const selected = ref([])

const notice = ref("Pages share this tab's data, including after a refresh.")

const statusOptions = ['All', 'Not started', 'In progress', 'Completed'].map((value) => ({
  value,
  label: value,
}))

const categories = ['Engineering', 'Design', 'Operations'].map((value) => ({
  value,
  label: value,
}))

const categoryOptions = [{ value: 'All', label: 'All categories' }, ...categories]

const priorities = ['Normal', 'High', 'Urgent'].map((value) => ({
  value,
  label: value,
}))

const projects = computed(() => rows.value.filter((row) => !row.archived))

const filtered = computed(() =>
  rows.value.filter(
    (row) =>
      Boolean(row.archived) === applied.value.archived &&
      (!applied.value.keyword ||
        `${row.key} ${row.name} ${row.owner} ${row.category}`
          .toLowerCase()
          .includes(applied.value.keyword.toLowerCase())) &&
      (applied.value.status === 'All' || row.status === applied.value.status) &&
      (applied.value.category === 'All' || row.category === applied.value.category) &&
      (!applied.value.favorites || favorites.value.includes(row.key)),
  ),
)

const pageRows = computed(() => filtered.value.slice((current.value - 1) * 4, current.value * 4))

watch(
  () => filtered.value.length,
  (length) => {
    current.value = Math.min(current.value, Math.max(1, Math.ceil(length / 4)))
  },
  { flush: 'sync' },
)

const done = computed(() => projects.value.filter((row) => row.status === 'Completed').length)

const budget = computed(() => projects.value.reduce((sum, row) => sum + row.budget, 0))

const overdue = computed(
  () => projects.value.filter((row) => row.status !== 'Completed' && row.dueDate && row.dueDate < day(0)).length,
)

const activeKey = ref(null)

const detailOpen = ref(false)

const createOpen = ref(false)

const archiveOpen = ref(false)

const editingKey = ref(null)

const pendingArchive = ref([])

const fresh = () => ({
  name: '',
  owner: '',
  category: 'Engineering',
  priority: 'Normal',
  budget: 0,
  startDate: day(0),
  dueDate: day(7),
  description: '',
})

const draft = ref(fresh())

function search() {
  applied.value = { ...query.value, keyword: query.value.keyword.trim() }
  current.value = 1
  selected.value = []
  notice.value = `Matching projects: ${filtered.value.length}.`
}

function clear() {
  query.value = {
    keyword: '',
    status: 'All',
    category: 'All',
    archived: false,
    favorites: false,
  }
  search()
}

function finish(row) {
  deliverProject(row)
  notice.value = `‘${row.name}’ is complete. Metrics and details are up to date.`
}

function finishSelected() {
  const batch = filtered.value.filter((row) => selected.value.includes(row.key))
  batch.forEach(deliverProject)
  notice.value = `Completed ${batch.length} selected projects.`
  selected.value = []
}

function startCreate() {
  editingKey.value = null
  draft.value = fresh()
  createOpen.value = true
}

function startEdit(row) {
  editingKey.value = row.key
  draft.value = clone(row)
  createOpen.value = true
}

function create({ errors } = {}) {
  if (errors || projectError(draft.value)) {
    notice.value = errors ? 'Check the required fields.' : projectError(draft.value)
    return null
  }
  const row = saveProject(draft.value, editingKey.value)
  if (!row) return null
  const editing = Boolean(editingKey.value)
  createOpen.value = false
  clear()
  notice.value = `${editing ? 'Saved' : 'Created'} ${row.name}.`
  return row
}

function requestArchive(ids) {
  pendingArchive.value = ids
  archiveOpen.value = true
}

function confirmArchive() {
  setArchived(pendingArchive.value)
  selected.value = []
  archiveOpen.value = false
  notice.value = 'Projects archived. Use the archive filter to restore them.'
}

function restore(row) {
  setArchived([row.key], false)
  notice.value = `Restored ${row.name}.`
}

function reset() {
  resetWorkspace()
  clear()
  activeKey.value = null
  detailOpen.value = false
  createOpen.value = false
  selected.value = []
  notice.value = 'Sample workspace reset.'
}

function csv() {
  const escape = (value) =>
    `"${String(typeof value === 'string' && /^[=+@-]/.test(value) ? `'${value}` : value).replace(/"/g, '""')}"`
  return (
    '\ufeff' +
    [
      ['Project ID', 'Project name', 'Owner', 'Category', 'Status', 'Budget', 'Due date'],
      ...filtered.value.map((row) => [row.key, row.name, row.owner, row.category, row.status, row.budget, row.dueDate]),
    ]
      .map((line) => line.map(escape).join(','))
      .join('\r\n')
  )
}

function exportCsv() {
  const url = URL.createObjectURL(new Blob([csv()], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'Project search results.csv'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  notice.value = `Exported ${filtered.value.length} matching records.`
}

function href(page, query = {}) {
  const current = typeof window === 'undefined' ? '' : window.location.pathname
  const marker = '/en-US/practices/'
  const base = current.includes(marker) ? current.slice(0, current.indexOf(marker)) : ''
  const search = new URLSearchParams(query).toString()
  return base + marker + page + '/' + (search ? '?' + search : '')
}

function go(page, query) {
  window.location.assign(href(page, query))
}

const required = [{ required: true, whitespace: true, message: 'This field is required.' }]

const money = (value) => Number(value).toLocaleString('en-US', { maximumFractionDigits: 2 })

const columns = [
  { title: 'Project / ID', slotName: 'project' },
  { title: 'Owner', dataIndex: 'owner' },
  { title: 'Progress and status', slotName: 'state' },
  { title: 'Budget', slotName: 'budget' },
  { title: 'Due date', dataIndex: 'dueDate' },
  { title: 'Actions', slotName: 'actions' },
]
</script>
<template>
  <c-config-provider :locale="cedarEnUS">
    <c-space class="practice-page" direction="column" block size="lg"
      ><c-page-header
        title="Project management"
        subtitle="Search, edit, deliver and archive projects in one list"
        :show-back="false"
        ><template #extra
          ><c-space wrap
            ><c-button @click="exportCsv">Export filtered results</c-button
            ><c-button @click="reset">Reset workspace</c-button
            ><c-button status="primary" @click="startCreate">Quick create</c-button></c-space
          ></template
        ></c-page-header
      ><c-space wrap size="sm"
        ><c-button @click="go('dashboard')">Dashboard</c-button><c-button @click="go('list')">Project list</c-button
        ><c-button @click="go('card')">Card view</c-button
        ><c-button status="primary" @click="go('form')">New request</c-button></c-space
      ><c-typography-paragraph
        >Local sample workspace · Changes are shared across these pages for this tab. You can restore archived projects.
        Reset restores the sample data.</c-typography-paragraph
      ><c-grid :cols="{ xs: 2, md: 4 }" :col-gap="16" :row-gap="16"
        ><c-grid-item
          ><c-card><c-statistic title="Active projects" :value="projects.length" /></c-card></c-grid-item
        ><c-grid-item
          ><c-card><c-statistic title="Delivered" :value="done" /></c-card></c-grid-item
        ><c-grid-item
          ><c-card><c-statistic title="Overdue" :value="overdue" /></c-card></c-grid-item
        ><c-grid-item
          ><c-card
            ><c-statistic
              title="Total budget (CNY)"
              :value="budget"
              show-group-separator /></c-card></c-grid-item></c-grid
      ><c-card title="Filter projects"
        ><c-form :model="query" layout="vertical" @submit="search"
          ><c-grid :cols="{ xs: 1, md: 3 }" :col-gap="16" :row-gap="8"
            ><c-grid-item
              ><c-form-item label="Keyword"
                ><c-input
                  v-model="query.keyword"
                  placeholder="Project name, ID, owner or category"
                  edit-mode="direct"
                  clearable /></c-form-item></c-grid-item
            ><c-grid-item
              ><c-form-item label="Project status"
                ><c-select
                  v-model="query.status"
                  :options="statusOptions"
                  edit-mode="direct" /></c-form-item></c-grid-item
            ><c-grid-item
              ><c-form-item label="Category"
                ><c-select
                  v-model="query.category"
                  :options="categoryOptions"
                  edit-mode="direct" /></c-form-item></c-grid-item></c-grid
          ><c-space wrap
            ><c-checkbox v-model="query.archived" edit-mode="direct">Show archived projects</c-checkbox
            ><c-checkbox v-model="query.favorites" edit-mode="direct">Favorites only</c-checkbox
            ><c-button html-type="submit" status="primary">Search projects</c-button
            ><c-button @click="clear">Clear filters</c-button></c-space
          ></c-form
        ></c-card
      ><c-card title="Project register"
        ><template #title-action
          ><c-space wrap
            ><c-button :disabled="!selected.length || applied.archived" @click="finishSelected"
              >Deliver selected ({{ selected.length }})</c-button
            ><c-button :disabled="!selected.length || applied.archived" @click="requestArchive([...selected])"
              >Archive selected</c-button
            ></c-space
          ></template
        ><c-table
          :columns="columns"
          :data="pageRows"
          :pagination="false"
          row-key="key"
          v-model:selected-keys="selected"
          :row-selection="{ type: 'checkbox', showCheckedAll: true }"
          ><template #project="{ record }"
            ><c-space direction="column" size="xs"
              ><c-link
                :href="href('detail', { project: record.key })"
                @click.prevent="go('detail', { project: record.key })"
                >{{ record.name }}</c-link
              ><c-tag>{{ record.key }} · {{ record.category }}</c-tag></c-space
            ></template
          ><template #state="{ record }"
            ><c-space direction="column" block size="xs"
              ><c-tag :status="record.status === 'Completed' ? 'success' : 'primary'">{{ record.status }}</c-tag
              ><c-progress :percent="record.progress" /></c-space></template
          ><template #budget="{ record }">{{ money(record.budget) }} CNY</template
          ><template #actions="{ record }"
            ><c-space wrap
              ><c-button size="sm" @click="go('detail', { project: record.key })">Details</c-button
              ><c-button v-if="!record.archived" size="sm" @click="startEdit(record)">Edit</c-button
              ><c-button
                v-if="!record.archived"
                size="sm"
                :disabled="record.status === 'Completed'"
                @click="finish(record)"
                >Deliver</c-button
              ><c-button v-if="record.archived" size="sm" @click="restore(record)">Restore</c-button
              ><c-button v-else size="sm" @click="requestArchive([record.key])">Archive</c-button></c-space
            ></template
          ></c-table
        ><c-empty
          v-if="!filtered.length"
          description="No matching projects. Clear the filters to see all projects." /><template #footer
          ><c-pagination v-model="current" :total="filtered.length" :page-size="4" /></template></c-card
      ><c-typography-paragraph role="status" aria-live="polite">{{ notice }}</c-typography-paragraph
      ><c-dialog
        v-model:open="createOpen"
        :title="editingKey ? 'Edit project details' : 'Create a project'"
        :footer="false"
        :unmount-on-close="true"
        ><c-form :model="draft" layout="vertical" @submit="create"
          ><c-grid :cols="{ xs: 1, md: 2 }" :col-gap="16" :row-gap="8"
            ><c-grid-item
              ><c-form-item label="Project name" field="name" :rules="required" feedback
                ><c-input
                  v-model="draft.name"
                  edit-mode="direct"
                  placeholder="Project name" /></c-form-item></c-grid-item
            ><c-grid-item
              ><c-form-item label="Owner" field="owner" :rules="required" feedback
                ><c-input v-model="draft.owner" edit-mode="direct" placeholder="Owner" /></c-form-item></c-grid-item
            ><c-grid-item
              ><c-form-item label="Category" field="category"
                ><c-select
                  v-model="draft.category"
                  :options="categories"
                  edit-mode="direct" /></c-form-item></c-grid-item
            ><c-grid-item
              ><c-form-item label="Priority" field="priority"
                ><c-select
                  v-model="draft.priority"
                  :options="priorities"
                  edit-mode="direct" /></c-form-item></c-grid-item
            ><c-grid-item
              ><c-form-item label="Start date" field="startDate"
                ><c-date
                  v-model="draft.startDate"
                  value-format="YYYY-MM-DD"
                  edit-mode="direct" /></c-form-item></c-grid-item
            ><c-grid-item
              ><c-form-item label="Due date" field="dueDate"
                ><c-date
                  v-model="draft.dueDate"
                  value-format="YYYY-MM-DD"
                  edit-mode="direct" /></c-form-item></c-grid-item
            ><c-grid-item
              ><c-form-item label="Project budget (CNY)" field="budget"
                ><c-input-number
                  v-model="draft.budget"
                  :min="0"
                  :precision="2"
                  edit-mode="direct" /></c-form-item></c-grid-item></c-grid
          ><c-form-item label="Description" field="description"
            ><c-textarea
              v-model="draft.description"
              edit-mode="direct"
              placeholder="Goals, deliverables and acceptance criteria" /></c-form-item
          ><c-space wrap
            ><c-button html-type="submit" status="primary">{{
              editingKey ? 'Save project' : 'Create project'
            }}</c-button
            ><c-button @click="createOpen = false">Cancel</c-button></c-space
          ><c-typography-paragraph role="status" aria-live="polite">{{ notice }}</c-typography-paragraph></c-form
        ></c-dialog
      ><c-dialog v-model:open="archiveOpen" title="Archive selected projects?" :footer="false"
        ><c-space direction="column" block
          ><c-typography-paragraph
            >Archive the selected projects? Their tasks and history are kept. Restore them using the ‘Archived’
            filter.</c-typography-paragraph
          ><c-space wrap
            ><c-button status="warning" @click="confirmArchive">Confirm archive</c-button
            ><c-button @click="archiveOpen = false">Keep project</c-button></c-space
          ></c-space
        ></c-dialog
      ></c-space
    >
  </c-config-provider>
</template>
<style scoped>
.practice-page {
  width: 100%;
  min-width: 0;
}
.practice-page :deep(.c-grid-item) {
  min-width: 0;
}
.practice-page :deep(.c-grid) {
  width: 100%;
}
.practice-page :deep(.c-space__item) {
  min-width: 0;
}
</style>
