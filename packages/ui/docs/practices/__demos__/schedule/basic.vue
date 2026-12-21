<script setup>
import { computed, reactive, ref } from 'vue'
import { Message } from '@cedar-design/ui-vue'

const filterType = ref('all')
const dialogOpen = ref(false)

const engineers = [
  { label: '孟帅', value: '孟帅' },
  { label: '吴甲明', value: '吴甲明' },
  { label: '陈琳', value: '陈琳' },
]

const allEvents = ref([
  {
    id: 'ev-1',
    category: 'inspect',
    title: '【电气巡检】虹桥换电站 · 孟帅',
    start: '2026-12-21T09:30:00',
    end: '2026-12-21T11:30:00',
  },
  {
    id: 'ev-2',
    category: 'upgrade',
    title: '【固件升级】嘉定超充集群 · 陈琳',
    start: '2026-12-21T14:00:00',
    end: '2026-12-21T16:00:00',
  },
  {
    id: 'ev-3',
    category: 'inspect',
    title: '【消防核验】苏州工业园站 · 吴甲明',
    start: '2026-12-22T10:00:00',
    end: '2026-12-22T12:00:00',
  },
])

const visibleEvents = computed({
  get: () =>
    filterType.value === 'all' ? allEvents.value : allEvents.value.filter((e) => e.category === filterType.value),
  set: (val) => {
    allEvents.value = val
  },
})

const draft = reactive({
  station: '杭州未来科技城站',
  category: 'inspect',
  owner: '吴甲明',
  slot: '09:00-11:00',
})

function addSchedule() {
  const [startHm, endHm] = draft.slot.split('-')
  const prefix = draft.category === 'inspect' ? '【电气巡检】' : '【固件升级】'
  allEvents.value = [
    ...allEvents.value,
    {
      id: `ev-${allEvents.value.length + 1}`,
      category: draft.category,
      title: `${prefix}${draft.station} · ${draft.owner}`,
      start: `2026-12-21T${startHm}:00`,
      end: `2026-12-21T${endHm}:00`,
    },
  ]
  dialogOpen.value = false
  Message.success('已排入巡检日历')
}
</script>

<template>
  <c-space direction="column" block size="lg">
    <c-page-header title="巡检计划与排班日历" subtitle="基于 Scheduler 可视化编排现场巡检与维护窗口" :show-back="false">
      <template #extra>
        <c-space>
          <c-radio-group
            v-model="filterType"
            variant="enclosed"
            :options="[
              { label: '全部排期', value: 'all' },
              { label: '现场巡检', value: 'inspect' },
              { label: '固件升级', value: 'upgrade' },
            ]"
          />
          <c-button status="primary" variant="default" @click="dialogOpen = true">新增排期</c-button>
        </c-space>
      </template>
    </c-page-header>

    <c-card>
      <c-scheduler v-model="visibleEvents" default-date="2026-12-21" />
    </c-card>

    <c-dialog v-model:open="dialogOpen" title="新增巡检排期" @confirm="addSchedule" unmount-on-close>
      <c-form :model="draft" layout="vertical">
        <c-form-item label="目标场站" required>
          <c-input v-model="draft.station" />
        </c-form-item>
        <c-form-item label="任务类型">
          <c-select
            v-model="draft.category"
            :options="[
              { label: '现场电气巡检', value: 'inspect' },
              { label: '夜间固件升级', value: 'upgrade' },
            ]"
          />
        </c-form-item>
        <c-form-item label="指派工程师">
          <c-people-select v-model="draft.owner" :options="engineers" />
        </c-form-item>
        <c-form-item label="执行时段 (2026-12-21)">
          <c-select
            v-model="draft.slot"
            :options="[
              { label: '上午 09:00 - 11:00', value: '09:00-11:00' },
              { label: '下午 13:30 - 15:30', value: '13:30-15:30' },
              { label: '晚间 19:00 - 21:00', value: '19:00-21:00' },
            ]"
          />
        </c-form-item>
      </c-form>
    </c-dialog>
  </c-space>
</template>
