<script setup>
import { computed, reactive, ref } from 'vue'
import {
  Button as CButton,
  Card as CCard,
  ConfigProvider as CConfigProvider,
  Dialog as CDialog,
  Form as CForm,
  FormItem as CFormItem,
  Input as CInput,
  Message,
  PageHeader as CPageHeader,
  PeopleSelect as CPeopleSelect,
  RadioGroup as CRadioGroup,
  Scheduler as CScheduler,
  Select as CSelect,
  Space as CSpace,
  cedarEnUS,
} from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/style'

const filterType = ref('all')
const dialogOpen = ref(false)
const engineers = [
  { label: 'Liam', value: 'Liam' },
  { label: 'Noah', value: 'Noah' },
  { label: 'Emma', value: 'Emma' },
]

const allEvents = ref([
  { id: 'ev-1', category: 'inspect', title: '[Electrical] Hongqiao Hub · Liam', start: '2026-12-21T09:30:00', end: '2026-12-21T11:30:00' },
  { id: 'ev-2', category: 'upgrade', title: '[Firmware] Jiading Cluster · Emma', start: '2026-12-21T14:00:00', end: '2026-12-21T16:00:00' },
  { id: 'ev-3', category: 'inspect', title: '[Safety] Suzhou Park Hub · Noah', start: '2026-12-22T10:00:00', end: '2026-12-22T12:00:00' },
])

const visibleEvents = computed({
  get: () => (filterType.value === 'all' ? allEvents.value : allEvents.value.filter((e) => e.category === filterType.value)),
  set: (val) => {
    allEvents.value = val
  },
})

const draft = reactive({ station: 'Hangzhou Tech Hub', category: 'inspect', owner: 'Noah', slot: '09:00-11:00' })

function addSchedule() {
  const [startHm, endHm] = draft.slot.split('-')
  const tag = draft.category === 'inspect' ? '[Electrical]' : '[Firmware]'
  allEvents.value = [
    ...allEvents.value,
    {
      id: `ev-${allEvents.value.length + 1}`,
      category: draft.category,
      title: `${tag} ${draft.station} · ${draft.owner}`,
      start: `2026-12-21T${startHm}:00`,
      end: `2026-12-21T${endHm}:00`,
    },
  ]
  dialogOpen.value = false
  Message.success('Inspection scheduled')
}
</script>

<template>
  <c-config-provider :locale="cedarEnUS">
    <c-space direction="column" block size="lg">
      <c-page-header title="Inspection & Shift Calendar" subtitle="Visual maintenance scheduling powered by Scheduler" :show-back="false">
        <template #extra>
          <c-space>
            <c-radio-group
              v-model="filterType"
              variant="enclosed"
              :options="[
                { label: 'All', value: 'all' },
                { label: 'Inspections', value: 'inspect' },
                { label: 'Firmware', value: 'upgrade' },
              ]"
            />
            <c-button status="primary" variant="default" @click="dialogOpen = true">Schedule Task</c-button>
          </c-space>
        </template>
      </c-page-header>

      <c-card>
        <c-scheduler v-model="visibleEvents" default-date="2026-12-21" />
      </c-card>

      <c-dialog v-model:open="dialogOpen" title="Schedule Inspection" @confirm="addSchedule" unmount-on-close>
        <c-form :model="draft" layout="vertical">
          <c-form-item label="Target Station" required><c-input v-model="draft.station" /></c-form-item>
          <c-form-item label="Task Type">
            <c-select v-model="draft.category" :options="[{ label: 'Field Inspection', value: 'inspect' }, { label: 'Firmware Upgrade', value: 'upgrade' }]" />
          </c-form-item>
          <c-form-item label="Engineer"><c-people-select v-model="draft.owner" :options="engineers" /></c-form-item>
          <c-form-item label="Time Slot (2026-12-21)">
            <c-select v-model="draft.slot" :options="[{ label: '09:00 - 11:00', value: '09:00-11:00' }, { label: '13:30 - 15:30', value: '13:30-15:30' }]" />
          </c-form-item>
        </c-form>
      </c-dialog>
    </c-space>
  </c-config-provider>
</template>
