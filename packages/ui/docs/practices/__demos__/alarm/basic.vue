<script setup>
import { computed, ref } from 'vue'
import { Message } from '@cedar-design/ui-vue'

const levelFilter = ref('all')
const drawerOpen = ref(false)
const activeAlarm = ref(null)
const dispatchOwner = ref('')
const resolveNote = ref('')

const engineers = [
  { label: '孟帅（华东值班长）', value: '孟帅' },
  { label: '吴甲明（现场排障组）', value: '吴甲明' },
  { label: '陈琳（设备固件组）', value: '陈琳' },
]

const alarms = ref([
  {
    key: 'ALM-901',
    level: 'P0',
    station: '上海虹桥枢纽换电站',
    device: '2 号液冷充电终端',
    reason: '枪线温度超阈值 (92°C)',
    status: '待派单',
    owner: '未指派',
    logs: ['14:32 边缘网关上报枪线温度异常告警'],
  },
  {
    key: 'ALM-902',
    level: 'P1',
    station: '苏州工业园超充站',
    device: 'BMS 通讯网关 #04',
    reason: '心跳包连续丢失 3 次',
    status: '处理中',
    owner: '吴甲明',
    logs: ['14:15 已自动派单至 吴甲明', '14:10 网关上报心跳超时'],
  },
  {
    key: 'ALM-903',
    level: 'P2',
    station: '深圳湾科技园换电站',
    device: '安防摄像头 CAM-02',
    reason: '夜间补光灯电流偏低',
    status: '已恢复',
    owner: '陈琳',
    logs: ['13:40 陈琳 远程重启补光模块恢复正常', '13:05 巡检任务触发低优先级告警'],
  },
])

const p0Pending = computed(() => alarms.value.filter((a) => a.level === 'P0' && a.status !== '已恢复').length)
const filtered = computed(() =>
  alarms.value.filter((a) => levelFilter.value === 'all' || a.level === levelFilter.value),
)

const columns = [
  { title: '告警单号', dataIndex: 'key' },
  { title: '级别', slotName: 'level' },
  { title: '场站 / 设备', slotName: 'target' },
  { title: '故障摘要', dataIndex: 'reason' },
  { title: '责任人', dataIndex: 'owner' },
  { title: '状态', slotName: 'status' },
  { title: '操作', slotName: 'actions' },
]

function openHandle(row) {
  activeAlarm.value = row
  dispatchOwner.value = row.owner === '未指派' ? '吴甲明' : row.owner
  resolveNote.value = ''
  drawerOpen.value = true
}
function assignTicket() {
  if (!activeAlarm.value || !dispatchOwner.value) return
  activeAlarm.value.owner = dispatchOwner.value
  activeAlarm.value.status = '处理中'
  activeAlarm.value.logs.unshift(`刚刚 转派工单至 ${dispatchOwner.value}`)
  Message.success(`已指派给 ${dispatchOwner.value}`)
}
function closeTicket() {
  if (!activeAlarm.value) return
  activeAlarm.value.status = '已恢复'
  activeAlarm.value.logs.unshift(`刚刚 关闭工单：${resolveNote.value.trim() || '现场排障恢复正常'}`)
  drawerOpen.value = false
  Message.success(`告警 ${activeAlarm.value.key} 已闭环`)
}
</script>

<template>
  <c-space direction="column" block size="lg">
    <c-page-header title="告警与工单调度台" subtitle="实时设备异常监控、一键派单与排障闭环" :show-back="false">
      <template #extra>
        <c-radio-group
          v-model="levelFilter"
          variant="enclosed"
          :options="[
            { label: '全部告警', value: 'all' },
            { label: 'P0 阻断', value: 'P0' },
            { label: 'P1 预警', value: 'P1' },
            { label: 'P2 提示', value: 'P2' },
          ]"
        />
      </template>
    </c-page-header>

    <c-alert
      v-if="p0Pending"
      status="danger"
      :title="`当前有 ${p0Pending} 条 P0 级阻断告警待处置，请优先派单核查`"
    />

    <c-card>
      <c-table :columns="columns" :data="filtered" row-key="key" :pagination="false">
        <template #level="{ record }">
          <c-tag :color="record.level === 'P0' ? 'red' : record.level === 'P1' ? 'orange' : 'blue'">
            {{ record.level }}
          </c-tag>
        </template>
        <template #target="{ record }">
          <c-typography-text>{{ record.station }} · {{ record.device }}</c-typography-text>
        </template>
        <template #status="{ record }">
          <c-tag :color="record.status === '已恢复' ? 'green' : record.status === '处理中' ? 'brand' : 'red'">
            {{ record.status }}
          </c-tag>
        </template>
        <template #actions="{ record }">
          <c-button size="sm" status="primary" variant="outline" @click="openHandle(record)">
            {{ record.status === '已恢复' ? '查看记录' : '派单处置' }}
          </c-button>
        </template>
      </c-table>
    </c-card>

    <c-drawer v-model:open="drawerOpen" :width="440" :footer="false" unmount-on-close>
      <template #title>工单处置 · {{ activeAlarm?.key }}</template>
      <c-space v-if="activeAlarm" direction="column" block size="md">
        <c-descriptions
          :column="1"
          :data="[
            { label: '告警场站', value: activeAlarm.station },
            { label: '故障设备', value: activeAlarm.device },
            { label: '告警原因', value: activeAlarm.reason },
            { label: '当前状态', value: activeAlarm.status },
          ]"
        />
        <c-form v-if="activeAlarm.status !== '已恢复'" layout="vertical">
          <c-form-item label="指派/转派工程师">
            <c-space block>
              <c-people-select v-model="dispatchOwner" :options="engineers" />
              <c-button variant="outline" @click="assignTicket">确认指派</c-button>
            </c-space>
          </c-form-item>
          <c-form-item label="排障结论备注">
            <c-textarea v-model="resolveNote" placeholder="填写恢复措施或更换备件编号" />
          </c-form-item>
          <c-button status="primary" variant="default" @click="closeTicket">标记已恢复并关单</c-button>
        </c-form>
        <c-section title="处置时间线">
          <c-timeline>
            <c-timeline-item v-for="(log, idx) in activeAlarm.logs" :key="idx">{{ log }}</c-timeline-item>
          </c-timeline>
        </c-section>
      </c-space>
    </c-drawer>
  </c-space>
</template>
