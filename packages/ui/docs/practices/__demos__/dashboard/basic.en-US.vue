<script setup>
import { computed, onMounted, reactive, ref, toRef, watch } from 'vue'
import {
  Button as CButton,
  Card as CCard,
  ConfigProvider as CConfigProvider,
  cedarEnUS,
  Empty as CEmpty,
  Form as CForm,
  FormItem as CFormItem,
  Grid as CGrid,
  GridItem as CGridItem,
  PageHeader as CPageHeader,
  Progress as CProgress,
  Select as CSelect,
  Space as CSpace,
  Statistic as CStatistic,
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

function deliverProject(row) {
  row.tasks.forEach((task) => {
    task.done = true
  })
  row.status = 'Completed'
  row.progress = 100
  record(row.key, `Project delivered: ${row.name}`)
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

const categories = ['Engineering', 'Design', 'Operations'].map((value) => ({
  value,
  label: value,
}))

const categoryOptions = [{ value: 'All', label: 'All categories' }, ...categories]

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

const activeKey = ref(null)

const detailOpen = ref(false)

const createOpen = ref(false)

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

function reset() {
  resetWorkspace()
  clear()
  activeKey.value = null
  detailOpen.value = false
  createOpen.value = false
  selected.value = []
  notice.value = 'Sample workspace reset.'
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

const category = ref('All')

const visible = computed(() =>
  projects.value.filter((row) => category.value === 'All' || row.category === category.value),
)

const completed = computed(() => visible.value.filter((row) => row.status === 'Completed').length)

const completion = computed(() =>
  visible.value.length ? Math.round((completed.value / visible.value.length) * 100) : 0,
)

const totalBudget = computed(() => visible.value.reduce((sum, row) => sum + row.budget, 0))

const visibleEvents = computed(() =>
  activity.value
    .filter((event) => !event.project || visible.value.some((row) => row.key === event.project))
    .slice(0, 6),
)

const pending = computed(() => visible.value.filter((row) => row.status !== 'Completed').slice(0, 4))

const timeLabel = (value) => new Date(value).toLocaleString('en-US')
</script>
<template>
  <c-config-provider :locale="cedarEnUS">
    <c-space class="practice-page" direction="column" block size="lg"
      ><c-page-header
        title="Team dashboard"
        subtitle="Project metrics, outstanding tasks, deliveries and team activity"
        :show-back="false"
        ><template #extra
          ><c-space wrap><c-button @click="reset">Reset workspace</c-button></c-space></template
        ></c-page-header
      ><c-space wrap size="sm"
        ><c-button @click="go('dashboard')">Dashboard</c-button><c-button @click="go('list')">Project list</c-button
        ><c-button @click="go('card')">Card view</c-button
        ><c-button status="primary" @click="go('form')">New request</c-button></c-space
      ><c-typography-paragraph
        >Local sample workspace · Changes are shared across these pages for this tab. You can restore archived projects.
        Reset restores the sample data.</c-typography-paragraph
      ><c-card title="Overview"
        ><c-form layout="vertical"
          ><c-form-item label="Scope"
            ><c-select v-model="category" :options="categoryOptions" edit-mode="direct" /></c-form-item></c-form
        ><c-grid :cols="{ xs: 2, md: 4 }" :col-gap="16" :row-gap="16"
          ><c-grid-item><c-statistic title="Projects in scope" :value="visible.length" /></c-grid-item
          ><c-grid-item><c-statistic title="Delivered projects" :value="completed" /></c-grid-item
          ><c-grid-item><c-statistic title="Budget (CNY)" :value="totalBudget" show-group-separator /></c-grid-item
          ><c-grid-item
            ><c-statistic title="Completion rate" :value="completion" suffix="%" /></c-grid-item></c-grid></c-card
      ><c-grid :cols="{ xs: 1, lg: 2 }" :col-gap="16" :row-gap="16"
        ><c-grid-item
          ><c-card title="My tasks"
            ><c-space direction="column" block
              ><c-card
                v-for="row in pending"
                :key="row.key"
                :title="row.name"
                :description="row.owner + ' · Due ' + row.dueDate"
                ><c-progress :percent="row.progress" /><template #footer
                  ><c-space wrap
                    ><c-button @click="go('detail', { project: row.key })">Open project</c-button
                    ><c-button @click="finish(row)">Mark delivered</c-button></c-space
                  ></template
                ></c-card
              ><c-empty
                v-if="!pending.length"
                description="All projects in this scope have been delivered." /></c-space></c-card></c-grid-item
        ><c-grid-item
          ><c-space direction="column" block
            ><c-card title="Deliveries by category"
              ><c-space direction="column" block
                ><c-space v-for="item in categories" :key="item.value" direction="column" block
                  ><c-typography-paragraph
                    >{{ item.label }} ·
                    {{ projects.filter((row) => row.category === item.value && row.status === 'Completed').length }}
                    /
                    {{ projects.filter((row) => row.category === item.value).length }}
                    Completed</c-typography-paragraph
                  ><c-progress
                    :percent="
                      projects.filter((row) => row.category === item.value).length
                        ? Math.round(
                            (projects.filter((row) => row.category === item.value && row.status === 'Completed')
                              .length /
                              projects.filter((row) => row.category === item.value).length) *
                              100,
                          )
                        : 0
                    " /></c-space></c-space></c-card
            ><c-card title="Recent activity"
              ><c-space direction="column" block
                ><c-typography-paragraph v-for="event in visibleEvents" :key="event.key"
                  >{{ timeLabel(event.at) }} · {{ event.text }}</c-typography-paragraph
                ><c-empty
                  v-if="!visibleEvents.length"
                  description="No activity yet" /></c-space></c-card></c-space></c-grid-item></c-grid
      ><c-typography-paragraph role="status" aria-live="polite">{{ notice }}</c-typography-paragraph></c-space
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
