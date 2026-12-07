<script setup>
import { onMounted, reactive, ref, toRef, watch } from 'vue'
import {
  Button as CButton,
  Card as CCard,
  Checkbox as CCheckbox,
  ConfigProvider as CConfigProvider,
  Date as CDate,
  cedarEnUS,
  Form as CForm,
  FormItem as CFormItem,
  Grid as CGrid,
  GridItem as CGridItem,
  Input as CInput,
  InputNumber as CInputNumber,
  PageHeader as CPageHeader,
  Result as CResult,
  Select as CSelect,
  Space as CSpace,
  Step as CStep,
  Steps as CSteps,
  Textarea as CTextarea,
  TypographyParagraph as CTypographyParagraph,
} from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/style'

const day = (offset) => {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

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

const categories = ['Engineering', 'Design', 'Operations'].map((value) => ({
  value,
  label: value,
}))

const priorities = ['Normal', 'High', 'Urgent'].map((value) => ({
  value,
  label: value,
}))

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

const step = ref(0)

const failNext = ref(false)

const committed = ref(null)

const formMessage = ref('Enter the project information, set a schedule and budget, then review your request.')

onMounted(() => {
  if (savedDraft.value) formMessage.value = 'A saved draft is available. Restore it to continue.'
})

function next({ errors } = {}) {
  if (errors) {
    formMessage.value = 'Complete the required fields.'
    return
  }
  if (step.value === 1 && projectError(draft.value)) {
    formMessage.value = projectError(draft.value)
    return
  }
  step.value++
  formMessage.value =
    step.value === 2 ? 'Review your request. You can still go back and edit it.' : 'Set the project schedule.'
}

function saveDraft() {
  savedDraft.value = JSON.parse(JSON.stringify(draft.value))
  formMessage.value = 'Draft saved. Return to this page or refresh this tab to restore it.'
}

function restoreDraft() {
  if (savedDraft.value) {
    draft.value = JSON.parse(JSON.stringify(savedDraft.value))
    step.value = 0
    formMessage.value = 'Your saved draft has been restored.'
  }
}

function submit() {
  if (failNext.value) {
    failNext.value = false
    formMessage.value = 'Save failed. Your entries are still here. Retry to submit the request.'
    return
  }
  const row = saveProject(draft.value)
  if (!row) {
    formMessage.value = projectError(draft.value)
    return
  }
  committed.value = row
  savedDraft.value = null
  step.value = 3
  formMessage.value = 'Project created. Open it in the list, cards or dashboard.'
}

function resetForm() {
  step.value = 0
  draft.value = fresh()
  committed.value = null
  failNext.value = false
  formMessage.value = 'Form cleared. Existing projects are unchanged.'
}
</script>
<template>
  <c-config-provider :locale="cedarEnUS">
    <c-space class="practice-page" direction="column" block size="lg"
      ><c-page-header
        title="New project request"
        subtitle="Project information → Plan and budget → Review → Complete"
        :show-back="false"
        ><template #extra
          ><c-space wrap><c-button @click="resetForm">Clear form</c-button></c-space></template
        ></c-page-header
      ><c-space wrap size="sm"
        ><c-button @click="go('dashboard')">Dashboard</c-button><c-button @click="go('list')">Project list</c-button
        ><c-button @click="go('card')">Card view</c-button
        ><c-button status="primary" @click="go('form')">New request</c-button></c-space
      ><c-card
        ><c-steps :model-value="step + 1"
          ><c-step>Project information</c-step><c-step>Plan and budget</c-step><c-step>Review</c-step
          ><c-step>Complete</c-step></c-steps
        ></c-card
      ><c-card v-if="step === 0" title="Project information"
        ><c-form :model="draft" layout="vertical" @submit="next"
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
                  edit-mode="direct" /></c-form-item></c-grid-item></c-grid
          ><c-space wrap
            ><c-button html-type="submit" status="primary">Next: plan and budget</c-button
            ><c-button @click="saveDraft">Save draft</c-button
            ><c-button :disabled="!savedDraft" @click="restoreDraft">Restore draft</c-button></c-space
          ></c-form
        ></c-card
      ><c-card v-else-if="step === 1" title="Plan and budget"
        ><c-form :model="draft" layout="vertical" @submit="next"
          ><c-grid :cols="{ xs: 1, md: 2 }" :col-gap="16" :row-gap="8"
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
            ><c-button html-type="submit" status="primary">Next: review</c-button
            ><c-button @click="step = 0">Back</c-button><c-button @click="saveDraft">Save draft</c-button></c-space
          ></c-form
        ></c-card
      ><c-card v-else-if="step === 2" title="Review your request"
        ><c-space direction="column" block
          ><c-typography-paragraph>Project: {{ draft.name }} · Owner: {{ draft.owner }}</c-typography-paragraph
          ><c-typography-paragraph
            >Category: {{ draft.category }} · Priority: {{ draft.priority }} · Budget:
            {{ money(draft.budget) }} CNY</c-typography-paragraph
          ><c-typography-paragraph
            >Schedule: {{ draft.startDate || 'Unscheduled' }} to
            {{ draft.dueDate || 'Unscheduled' }}</c-typography-paragraph
          ><c-typography-paragraph>Description: {{ draft.description || 'Not provided' }}</c-typography-paragraph
          ><c-checkbox v-model="failNext">Simulate a failed submission</c-checkbox
          ><c-space wrap
            ><c-button status="primary" @click="submit">{{
              formMessage.includes('failed') ? 'Retry submission' : 'Create project'
            }}</c-button
            ><c-button @click="step = 0">Back to edit</c-button></c-space
          ></c-space
        ></c-card
      ><c-card v-else
        ><c-result status="success" title="Project created" :subtitle="committed.key + ' · ' + committed.name"
          ><template #extra
            ><c-space wrap
              ><c-button status="primary" @click="go('detail', { project: committed.key })"
                >View project details</c-button
              ><c-button @click="go('list')">Back to project list</c-button
              ><c-button @click="resetForm">Create another</c-button></c-space
            ></template
          ></c-result
        ></c-card
      ><c-typography-paragraph role="status" aria-live="polite">{{ formMessage }}</c-typography-paragraph></c-space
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
