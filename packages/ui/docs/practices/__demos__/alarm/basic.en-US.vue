<script setup>
import { computed, ref } from 'vue'
import {
  Alert as CAlert,
  Button as CButton,
  Card as CCard,
  ConfigProvider as CConfigProvider,
  Descriptions as CDescriptions,
  Drawer as CDrawer,
  Form as CForm,
  FormItem as CFormItem,
  Message,
  PageHeader as CPageHeader,
  PeopleSelect as CPeopleSelect,
  RadioGroup as CRadioGroup,
  Section as CSection,
  Space as CSpace,
  Table as CTable,
  Tag as CTag,
  Textarea as CTextarea,
  Timeline as CTimeline,
  TimelineItem as CTimelineItem,
  TypographyText as CTypographyText,
  cedarEnUS,
} from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/style'

const levelFilter = ref('all')
const drawerOpen = ref(false)
const activeAlarm = ref(null)
const assignee = ref('Liam')
const note = ref('')

const engineers = [
  { label: 'Liam (Lead Operator)', value: 'Liam' },
  { label: 'Noah (Field Service)', value: 'Noah' },
  { label: 'Emma (Firmware)', value: 'Emma' },
]

const alarms = ref([
  { key: 'ALM-901', level: 'P0', site: 'Hongqiao Hub #2', reason: 'Cable temperature above 92C', status: 'Pending', owner: 'Unassigned', logs: ['14:32 Edge gateway reported thermal threshold alert'] },
  { key: 'ALM-902', level: 'P1', site: 'Suzhou Supercharger #4', reason: 'BMS heartbeat lost (3x)', status: 'In progress', owner: 'Noah', logs: ['14:15 Dispatched to Noah', '14:10 Gateway heartbeat timeout'] },
  { key: 'ALM-903', level: 'P2', site: 'Shenzhen Bay Hub', reason: 'Camera IR current low', status: 'Resolved', owner: 'Emma', logs: ['13:40 Remote reboot restored module'] },
])

const p0Count = computed(() => alarms.value.filter((a) => a.level === 'P0' && a.status !== 'Resolved').length)
const filtered = computed(() => alarms.value.filter((a) => levelFilter.value === 'all' || a.level === levelFilter.value))

const columns = [
  { title: 'Ticket', dataIndex: 'key' },
  { title: 'Level', slotName: 'level' },
  { title: 'Site', dataIndex: 'site' },
  { title: 'Summary', dataIndex: 'reason' },
  { title: 'Assignee', dataIndex: 'owner' },
  { title: 'Status', slotName: 'status' },
  { title: 'Action', slotName: 'actions' },
]

function openDrawer(row) {
  activeAlarm.value = row
  assignee.value = row.owner === 'Unassigned' ? 'Noah' : row.owner
  note.value = ''
  drawerOpen.value = true
}
function assignOwner() {
  if (!activeAlarm.value) return
  activeAlarm.value.owner = assignee.value
  activeAlarm.value.status = 'In progress'
  activeAlarm.value.logs.unshift(`Just now Assigned ticket to ${assignee.value}`)
  Message.success(`Assigned to ${assignee.value}`)
}
function resolveTicket() {
  if (!activeAlarm.value) return
  activeAlarm.value.status = 'Resolved'
  activeAlarm.value.logs.unshift(`Just now Closed: ${note.value.trim() || 'Coolant loop reset and verified'}`)
  drawerOpen.value = false
  Message.success(`Resolved ${activeAlarm.value.key}`)
}
</script>

<template>
  <c-config-provider :locale="cedarEnUS">
    <c-space direction="column" block size="lg">
      <c-page-header title="Alarms & Ticket Dispatch" subtitle="Severity filtering, drawer dispatch and audit timeline" :show-back="false">
        <template #extra>
          <c-radio-group
            v-model="levelFilter"
            variant="enclosed"
            :options="[
              { label: 'All', value: 'all' },
              { label: 'P0 Critical', value: 'P0' },
              { label: 'P1 Warning', value: 'P1' },
              { label: 'P2 Info', value: 'P2' },
            ]"
          />
        </template>
      </c-page-header>

      <c-alert v-if="p0Count" status="danger" :title="`${p0Count} critical P0 alarm requires immediate dispatch`" />

      <c-card>
        <c-table :columns="columns" :data="filtered" row-key="key" :pagination="false">
          <template #level="{ record }">
            <c-tag :color="record.level === 'P0' ? 'red' : record.level === 'P1' ? 'orange' : 'blue'">{{ record.level }}</c-tag>
          </template>
          <template #status="{ record }">
            <c-tag :color="record.status === 'Resolved' ? 'green' : record.status === 'In progress' ? 'brand' : 'red'">{{ record.status }}</c-tag>
          </template>
          <template #actions="{ record }">
            <c-button size="sm" status="primary" variant="outline" @click="openDrawer(record)">
              {{ record.status === 'Resolved' ? 'Timeline' : 'Dispatch' }}
            </c-button>
          </template>
        </c-table>
      </c-card>

      <c-drawer v-model:open="drawerOpen" :width="420" :footer="false" unmount-on-close>
        <template #title>Ticket {{ activeAlarm?.key }}</template>
        <c-space v-if="activeAlarm" direction="column" block size="md">
          <c-descriptions
            :column="1"
            :data="[
              { label: 'Site', value: activeAlarm.site },
              { label: 'Reason', value: activeAlarm.reason },
              { label: 'Status', value: activeAlarm.status },
            ]"
          />
          <c-form v-if="activeAlarm.status !== 'Resolved'" layout="vertical">
            <c-form-item label="Assign engineer">
              <c-space block>
                <c-people-select v-model="assignee" :options="engineers" />
                <c-button variant="outline" @click="assignOwner">Assign</c-button>
              </c-space>
            </c-form-item>
            <c-form-item label="Resolution note">
              <c-textarea v-model="note" placeholder="Record root cause and fix" />
            </c-form-item>
            <c-button status="primary" variant="default" @click="resolveTicket">Mark Resolved</c-button>
          </c-form>
          <c-section title="Activity Timeline">
            <c-timeline>
              <c-timeline-item v-for="(item, idx) in activeAlarm.logs" :key="idx">
                <c-typography-text>{{ item }}</c-typography-text>
              </c-timeline-item>
            </c-timeline>
          </c-section>
        </c-space>
      </c-drawer>
    </c-space>
  </c-config-provider>
</template>
