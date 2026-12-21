<script setup>
import { computed, ref } from 'vue'
import {
  Button as CButton,
  Card as CCard,
  ConfigProvider as CConfigProvider,
  Descriptions as CDescriptions,
  Empty as CEmpty,
  List as CList,
  ListItem as CListItem,
  Message,
  PageHeader as CPageHeader,
  Space as CSpace,
  Split as CSplit,
  Step as CStep,
  Steps as CSteps,
  TabPane as CTabPane,
  Tabs as CTabs,
  Tag as CTag,
  Textarea as CTextarea,
  TypographyText as CTypographyText,
  cedarEnUS,
} from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/style'

const tab = ref('pending')
const splitSize = ref(0.36)
const comment = ref('')

const orders = ref([
  { id: 'APR-301', title: 'East Grid Peak Tariff Update', applicant: 'Emma', summary: '0.45 -> 0.38 USD/kWh', status: 'Pending', step: 2, remark: '' },
  { id: 'APR-302', title: 'Liquid-Cooled Cable Allocation', applicant: 'Noah', summary: '4 units to Suzhou Hub', status: 'Pending', step: 2, remark: '' },
  { id: 'APR-303', title: 'OCC Read-Only Access Grant', applicant: 'Liam', summary: 'Role: occ:viewer', status: 'Approved', step: 3, remark: 'Approved under least-privilege policy' },
])

const queue = computed(() => orders.value.filter((o) => (tab.value === 'pending' ? o.status === 'Pending' : o.status !== 'Pending')))
const activeId = ref('APR-301')
const current = computed(() => queue.value.find((o) => o.id === activeId.value) || queue.value[0])

function decide(approved) {
  if (!current.value) return
  if (!approved && !comment.value.trim()) {
    return Message.warning('Enter a rejection reason before rejecting')
  }
  current.value.status = approved ? 'Approved' : 'Rejected'
  current.value.step = approved ? 3 : 2
  current.value.remark = comment.value.trim() || 'Approved as submitted'
  Message.success(`${current.value.id} ${current.value.status}`)
  comment.value = ''
  activeId.value = queue.value[0]?.id || ''
}
</script>

<template>
  <c-config-provider :locale="cedarEnUS">
    <c-space direction="column" block size="lg">
      <c-page-header title="Approval Center" subtitle="Master-detail review queue with workflow step tracking" :show-back="false" />

      <c-tabs v-model="tab" tab-list-aria-label="Approval queues">
        <c-tab-pane name="pending" title="Pending Review" />
        <c-tab-pane name="done" title="Processed" />
      </c-tabs>

      <c-card v-if="!queue.length">
        <c-empty description="No requests in this queue" />
      </c-card>

      <c-card v-else>
        <c-split v-model:size="splitSize" min="200px" style="min-height: 300px; width: 100%" aria-label="Resize approval queue">
          <template #first>
            <c-list>
              <c-list-item v-for="item in queue" :key="item.id">
                <c-space direction="column" size="xs" block>
                  <c-space justify="space-between" block>
                    <c-tag :color="item.status === 'Approved' ? 'green' : item.status === 'Rejected' ? 'red' : 'brand'">{{ item.status }}</c-tag>
                    <c-button size="sm" variant="outline" @click="activeId = item.id">Select</c-button>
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
                :status="current.status === 'Approved' ? 'finish' : current.status === 'Rejected' ? 'error' : 'process'"
              >
                <c-step description="Submitted">Drafted</c-step>
                <c-step description="Manager review">Approval</c-step>
                <c-step description="Published">Effective</c-step>
              </c-steps>
              <c-descriptions
                :column="{ xs: 1, md: 2 }"
                :data="[
                  { label: 'Request ID', value: current.id },
                  { label: 'Applicant', value: current.applicant },
                  { label: 'Change Summary', value: current.summary },
                  { label: 'Decision Note', value: current.remark || 'Awaiting review' },
                ]"
              />
              <c-space v-if="current.status === 'Pending'" direction="column" block size="sm">
                <c-textarea v-model="comment" placeholder="Review comment (required when rejecting)" />
                <c-space>
                  <c-button status="danger" variant="outline" @click="decide(false)">Reject</c-button>
                  <c-button status="primary" variant="default" @click="decide(true)">Approve</c-button>
                </c-space>
              </c-space>
            </c-space>
          </template>
        </c-split>
      </c-card>
    </c-space>
  </c-config-provider>
</template>
