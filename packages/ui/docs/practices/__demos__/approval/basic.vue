<script setup>
import { computed, ref } from 'vue'
import { Message } from '@cedar-design/ui-vue'

const tab = ref('pending')
const splitSize = ref(0.36)
const comment = ref('')

const orders = ref([
  {
    id: 'APR-301',
    title: '华东超充站高峰服务费配价调整',
    applicant: '陈琳',
    dept: '场站运营组',
    amount: '0.45 → 0.38 元/kWh',
    status: '待审批',
    step: 2,
    remark: '',
  },
  {
    id: 'APR-302',
    title: '上海嘉定仓 100kWh 应急备件调拨',
    applicant: '吴甲明',
    dept: '现场排障组',
    amount: '4 套液冷枪线组件',
    status: '待审批',
    step: 2,
    remark: '',
  },
  {
    id: 'APR-303',
    title: '生产环境告警平台只读权限开通',
    applicant: '孟帅',
    dept: '平台架构组',
    amount: '角色：occ:viewer',
    status: '已通过',
    step: 3,
    remark: '符合最小权限原则，予以开通',
  },
])

const queue = computed(() =>
  orders.value.filter((o) => (tab.value === 'pending' ? o.status === '待审批' : o.status !== '待审批')),
)
const activeId = ref('APR-301')
const current = computed(() => queue.value.find((o) => o.id === activeId.value) || queue.value[0])

function decide(approved) {
  if (!current.value) return
  if (!approved && !comment.value.trim()) {
    return Message.warning('驳回单据时请填写明确的驳回意见')
  }
  current.value.status = approved ? '已通过' : '已驳回'
  current.value.step = approved ? 3 : 2
  current.value.remark = comment.value.trim() || (approved ? '同意按计划执行' : '')
  Message.success(`${current.value.id} ${current.value.status}`)
  comment.value = ''
  activeId.value = queue.value[0]?.id || ''
}
</script>

<template>
  <c-space direction="column" block size="lg">
    <c-page-header title="流程审批中心" subtitle="Split 主从同屏核对单据明细与连续审批" :show-back="false" />

    <c-tabs v-model="tab" tab-list-aria-label="审批队列">
      <c-tab-pane name="pending" title="待我审批" />
      <c-tab-pane name="done" title="我已处理" />
    </c-tabs>

    <c-card v-if="!queue.length">
      <c-empty description="当前队列暂无审批单据" />
    </c-card>

    <c-card v-else>
      <c-split v-model:size="splitSize" min="200px" style="min-height: 320px; width: 100%" aria-label="调整审批列表宽度">
        <template #first>
          <c-list>
            <c-list-item v-for="item in queue" :key="item.id">
              <c-space direction="column" size="xs" block>
                <c-space justify="space-between" block>
                  <c-tag :color="item.status === '已通过' ? 'green' : item.status === '已驳回' ? 'red' : 'brand'">
                    {{ item.status }}
                  </c-tag>
                  <c-button size="sm" variant="outline" @click="activeId = item.id">查看</c-button>
                </c-space>
                <c-typography-text>{{ item.title }}</c-typography-text>
                <c-typography-text type="secondary">{{ item.id }} · {{ item.applicant }}</c-typography-text>
              </c-space>
            </c-list-item>
          </c-list>
        </template>

        <template #second>
          <c-space v-if="current" direction="column" block size="md" style="padding-left: 16px">
            <c-steps
              :model-value="current.step"
              :status="current.status === '已通过' ? 'finish' : current.status === '已驳回' ? 'error' : 'process'"
            >
              <c-step description="申请人提交">发起申请</c-step>
              <c-step description="负责人复核">主管审批</c-step>
              <c-step description="自动下发">归档生效</c-step>
            </c-steps>

            <c-descriptions
              :column="{ xs: 1, md: 2 }"
              :data="[
                { label: '审批单号', value: current.id },
                { label: '申请人', value: `${current.applicant} (${current.dept})` },
                { label: '变更内容', value: current.amount },
                { label: '审批结论', value: current.remark || '待签署意见' },
              ]"
            />

            <c-space v-if="current.status === '待审批'" direction="column" block size="sm">
              <c-textarea v-model="comment" placeholder="请输入审批意见（驳回时必填）" />
              <c-space>
                <c-button status="danger" variant="outline" @click="decide(false)">驳回修改</c-button>
                <c-button status="primary" variant="default" @click="decide(true)">审批通过</c-button>
              </c-space>
            </c-space>
          </c-space>
        </template>
      </c-split>
    </c-card>
  </c-space>
</template>
