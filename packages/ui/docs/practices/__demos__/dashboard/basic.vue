<script setup>
import { computed, ref } from 'vue'
import { Message } from '@cedar-design/ui-vue'

const region = ref('all')
const regions = [
  { label: '全部区域', value: 'all' },
  { label: '华东大区', value: 'east' },
  { label: '华南大区', value: 'south' },
]

const tasks = ref([
  { id: 'T-101', region: 'east', title: '上海虹桥场站 3 号终端离线核查', level: '高优', done: false },
  { id: 'T-102', region: 'south', title: '深圳南山备件仓周度盘点确认', level: '常规', done: false },
  { id: 'T-103', region: 'east', title: '苏州工业园峰谷电价策略生效复核', level: '高优', done: false },
  { id: 'T-104', region: 'south', title: '广州天河场站固件批次升级验收', level: '常规', done: true },
])

const stationStats = {
  all: { online: 142, maintenance: 12, fault: 4, powerKw: 38600 },
  east: { online: 86, maintenance: 7, fault: 2, powerKw: 24100 },
  south: { online: 56, maintenance: 5, fault: 2, powerKw: 14500 },
}

const currentStat = computed(() => stationStats[region.value])
const scopedTasks = computed(() =>
  tasks.value.filter((item) => region.value === 'all' || item.region === region.value),
)
const pendingCount = computed(() => scopedTasks.value.filter((item) => !item.done).length)

const distribution = computed(() => [
  { label: '在线运行', value: currentStat.value.online, color: '#00b42a' },
  { label: '例行维护', value: currentStat.value.maintenance, color: '#ff7d00' },
  { label: '故障待修', value: currentStat.value.fault, color: '#f53f3f' },
])

function resolveTask(task) {
  task.done = true
  Message.success(`已办结：${task.title}`)
}
</script>

<template>
  <c-space direction="column" block size="lg">
    <c-page-header title="运营工作台" subtitle="实时监控在网场站健康度与当日值班待办" :show-back="false">
      <template #extra>
        <c-radio-group v-model="region" variant="enclosed" :options="regions" />
      </template>
    </c-page-header>

    <c-grid :cols="{ xs: 2, md: 4 }" :col-gap="16" :row-gap="16">
      <c-grid-item>
        <c-card><c-statistic title="在线场站" :value="currentStat.online" /></c-card>
      </c-grid-item>
      <c-grid-item>
        <c-card><c-statistic title="实时总功率 (kW)" :value="currentStat.powerKw" show-group-separator /></c-card>
      </c-grid-item>
      <c-grid-item>
        <c-card><c-statistic title="故障待修" :value="currentStat.fault" /></c-card>
      </c-grid-item>
      <c-grid-item>
        <c-card><c-statistic title="待办事项" :value="pendingCount" /></c-card>
      </c-grid-item>
    </c-grid>

    <c-section title="场站运行状态构成" description="按当前所选区域实时汇总在网资源状态">
      <c-card>
        <c-progress-group
          :items="distribution"
          :max="currentStat.online + currentStat.maintenance + currentStat.fault"
          show-text
        />
      </c-card>
    </c-section>

    <c-section title="值班待办清单" description="高优事项需在当班次内闭环">
      <c-list>
        <c-list-item v-for="task in scopedTasks" :key="task.id">
          <c-space justify="space-between" align="center" block wrap>
            <c-space align="center">
              <c-tag :color="task.done ? 'green' : task.level === '高优' ? 'red' : 'blue'">
                {{ task.done ? '已办结' : task.level }}
              </c-tag>
              <c-typography-text>{{ task.id }} · {{ task.title }}</c-typography-text>
            </c-space>
            <c-button v-if="!task.done" size="sm" status="primary" variant="outline" @click="resolveTask(task)">
              标记办结
            </c-button>
          </c-space>
        </c-list-item>
      </c-list>
    </c-section>
  </c-space>
</template>
