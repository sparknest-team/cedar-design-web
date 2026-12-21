<script setup>
import { computed, ref } from 'vue'
import { Message } from '@cedar-design/ui-vue'

const stageNames = ['单据创建', '出库核验', '在途运输', '场站签收']
const step = ref(2)
const archived = ref(false)
const noteText = ref('')

const meta = [
  { label: '单据编号', value: 'BAT-2026-0892' },
  { label: '电池包规格', value: '100kWh 长续航电池包' },
  { label: '当前持有人', value: '孟帅（华东运维组）' },
  { label: '调出仓库', value: '上海嘉定中心仓' },
  { label: '目标场站', value: '苏州工业园换电站' },
  { label: '预计送达', value: '2026-12-22 18:00' },
]

const checks = ref([
  { id: 'c1', label: 'BMS 固件版本一致性校验通过', done: true },
  { id: 'c2', label: '电芯压差与绝缘阻抗检测合格', done: true },
  { id: 'c3', label: '防震锁扣与运输铅封拍照归档', done: false },
])

const logs = ref([
  { time: '14:20', text: '吴甲明 完成电芯绝缘阻抗出库复检' },
  { time: '11:05', text: '孟帅 创建电池调拨流转单 BAT-2026-0892' },
])

const allChecked = computed(() => checks.value.every((c) => c.done))

function toggleCheck(item, val) {
  item.done = val
  logs.value.unshift({ time: '刚刚', text: `${val ? '完成' : '撤回'}核验项：${item.label}` })
}
function advanceStep() {
  if (!allChecked.value) return Message.warning('请先完成全部出库核验清单')
  if (step.value < 4) {
    step.value += 1
    logs.value.unshift({ time: '刚刚', text: `流程推进至「${stageNames[step.value - 1]}」` })
    Message.success(`已推进至：${stageNames[step.value - 1]}`)
  }
}
function addNote() {
  if (!noteText.value.trim()) return
  logs.value.unshift({ time: '刚刚', text: `跟进备注：${noteText.value.trim()}` })
  noteText.value = ''
}
</script>

<template>
  <c-space direction="column" block size="lg">
    <c-page-header title="电池流转单详情" subtitle="BAT-2026-0892 · 100kWh 资产跨仓调拨" :show-back="false">
      <template #extra>
        <c-space>
          <c-tag :color="archived ? 'gray' : step === 4 ? 'green' : 'brand'">
            {{ archived ? '已归档' : step === 4 ? '已签收' : stageNames[step - 1] }}
          </c-tag>
          <c-button status="primary" variant="default" :disabled="archived || step >= 4" @click="advanceStep">推进下一阶段</c-button>
          <c-popconfirm content="归档后单据转为只读，确认归档？" @confirm="archived = true">
            <c-button variant="outline" :disabled="archived">归档单据</c-button>
          </c-popconfirm>
        </c-space>
      </template>
    </c-page-header>

    <c-card>
      <c-steps :model-value="step" :status="step === 4 ? 'finish' : 'process'">
        <c-step description="调拨立项">单据创建</c-step>
        <c-step description="安全检测">出库核验</c-step>
        <c-step description="干线物流">在途运输</c-step>
        <c-step description="入站上架">场站签收</c-step>
      </c-steps>
    </c-card>

    <c-section title="基础档案">
      <c-card>
        <c-descriptions :data="meta" :column="{ xs: 1, md: 3 }" />
      </c-card>
    </c-section>

    <c-card>
      <c-tabs default-value="checks" tab-list-aria-label="详情子模块">
        <c-tab-pane name="checks" title="出库安全核验">
          <c-list>
            <c-list-item v-for="item in checks" :key="item.id">
              <c-checkbox :model-value="item.done" :disabled="archived" @change="(v) => toggleCheck(item, v)">
                {{ item.label }}
              </c-checkbox>
            </c-list-item>
          </c-list>
        </c-tab-pane>
        <c-tab-pane name="logs" title="审计与流转记录">
          <c-space direction="column" block size="md">
            <c-space>
              <c-input v-model="noteText" placeholder="添加现场跟进备注" style="width: 280px" :disabled="archived" />
              <c-button variant="outline" :disabled="archived" @click="addNote">记录备注</c-button>
            </c-space>
            <c-timeline>
              <c-timeline-item v-for="(log, idx) in logs" :key="idx" :label="log.time">{{ log.text }}</c-timeline-item>
            </c-timeline>
          </c-space>
        </c-tab-pane>
      </c-tabs>
    </c-card>
  </c-space>
</template>
