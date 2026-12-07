<script setup>
import { computed, onMounted, reactive, ref, toRef, watch } from 'vue'
import {
  Button as CButton,
  Card as CCard,
  Checkbox as CCheckbox,
  ConfigProvider as CConfigProvider,
  Date as CDate,
  Descriptions as CDescriptions,
  Dialog as CDialog,
  cedarEnUS,
  Empty as CEmpty,
  Form as CForm,
  FormItem as CFormItem,
  Grid as CGrid,
  GridItem as CGridItem,
  Input as CInput,
  InputNumber as CInputNumber,
  PageHeader as CPageHeader,
  Progress as CProgress,
  Result as CResult,
  Select as CSelect,
  Space as CSpace,
  Step as CStep,
  Steps as CSteps,
  TabPane as CTabPane,
  Tabs as CTabs,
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

function toggleTask(row, key, done) {
  const task = row.tasks.find((item) => item.key === key)
  if (!task) return
  task.done = done
  row.progress = Math.round((row.tasks.filter((item) => item.done).length / row.tasks.length) * 100)
  row.status = row.progress === 100 ? 'Completed' : row.progress ? 'In progress' : 'Not started'
  record(row.key, `${done ? 'Completed' : 'Reopened'} task: ${task.title}`)
}

function recordNote(row, text) {
  const value = text.trim()
  if (!value) return false
  record(row.key, `Update: ${value}`)
  return true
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

const categories = ['Engineering', 'Design', 'Operations'].map((value) => ({
  value,
  label: value,
}))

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

const params = ref({})

onMounted(() => {
  params.value = Object.fromEntries(new URLSearchParams(window.location.search))
})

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

const project = computed(() => rows.value.find((row) => row.key === (params.value.project || projects.value[0]?.key)))

const noteText = ref('')

const projectEvents = computed(() => activity.value.filter((event) => event.project === project.value?.key))

const info = computed(() =>
  project.value
    ? [
        { label: 'Project ID', value: project.value.key },
        { label: 'Owner', value: project.value.owner },
        { label: 'Category', value: project.value.category },
        { label: 'Priority', value: project.value.priority },
        { label: 'Start date', value: project.value.startDate },
        { label: 'Due date', value: project.value.dueDate },
        { label: 'Budget', value: money(project.value.budget) + ' CNY' },
        {
          label: 'Current status',
          value: project.value.archived ? 'Archived' : project.value.status,
        },
      ]
    : [],
)

function addNote() {
  if (recordNote(project.value, noteText.value)) {
    noteText.value = ''
    notice.value = 'Update added to the project history and dashboard.'
  }
}

const timeLabel = (value) => new Date(value).toLocaleString('en-US')
</script>
<template>
  <c-config-provider :locale="cedarEnUS">
    <c-space class="practice-page" direction="column" block size="lg"
      ><c-result
        v-if="!project"
        status="404"
        title="Project not found"
        subtitle="The workspace may have been reset, or the project ID may be invalid."
        ><template #extra><c-button @click="go('list')">Back to project list</c-button></template></c-result
      ><template v-else
        ><c-page-header
          title="Project details"
          subtitle="Project details, tasks and activity stay in sync across pages"
          :show-back="false"
          ><template #extra
            ><c-space wrap
              ><c-button v-if="!project.archived" @click="startEdit(project)">Edit project</c-button
              ><c-button
                v-if="!project.archived"
                :disabled="project.status === 'Completed'"
                status="primary"
                @click="finish(project)"
                >Mark delivered</c-button
              ><c-button v-if="project.archived" @click="restore(project)">Restore project</c-button
              ><c-button v-else @click="requestArchive([project.key])">Archive project</c-button></c-space
            ></template
          ></c-page-header
        ><c-space wrap size="sm"
          ><c-button @click="go('dashboard')">Dashboard</c-button><c-button @click="go('list')">Project list</c-button
          ><c-button @click="go('card')">Card view</c-button
          ><c-button status="primary" @click="go('form')">New request</c-button></c-space
        ><c-card :title="project.name" :subtitle="project.key" :description="project.description"
          ><template #title-action
            ><c-tag>{{ project.archived ? 'Archived' : project.status }}</c-tag></template
          ><c-progress :percent="project.progress" /><c-steps
            :model-value="project.status === 'Completed' ? 3 : project.status === 'In progress' ? 2 : 1"
            ><c-step>Create project</c-step><c-step>Delivery</c-step><c-step>Delivered</c-step></c-steps
          ></c-card
        ><c-tabs default-value="info"
          ><c-tab-pane name="info" title="Project information"
            ><c-card title="Project details"
              ><c-descriptions :data="info" :column="{ xs: 1, md: 2 }" bordered /></c-card></c-tab-pane
          ><c-tab-pane name="tasks" title="Tasks"
            ><c-card title="Delivery tasks"
              ><c-space direction="column" block
                ><c-checkbox
                  v-for="task in project.tasks"
                  :key="task.key"
                  :model-value="task.done"
                  :disabled="project.archived"
                  @update:model-value="(checked) => toggleTask(project, task.key, checked)"
                  >{{ task.title }}</c-checkbox
                ></c-space
              ></c-card
            ></c-tab-pane
          ><c-tab-pane name="history" title="Activity log"
            ><c-card title="Project activity"
              ><c-space direction="column" block
                ><c-typography-paragraph v-for="event in projectEvents" :key="event.key"
                  >{{ timeLabel(event.at) }} · {{ event.text }}</c-typography-paragraph
                ><c-empty
                  v-if="!projectEvents.length"
                  description="No updates for this project yet" /></c-space></c-card></c-tab-pane></c-tabs
        ><c-card title="New update"
          ><c-form layout="vertical"
            ><c-form-item label="Update"
              ><c-textarea
                v-model="noteText"
                placeholder="Describe progress, risks or next steps"
                :disabled="project.archived"
                edit-mode="direct" /></c-form-item></c-form
          ><c-button status="primary" :disabled="!noteText.trim() || project.archived" @click="addNote"
            >Add update</c-button
          ></c-card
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
        ></template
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
