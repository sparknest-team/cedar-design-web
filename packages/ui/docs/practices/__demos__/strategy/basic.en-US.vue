<script setup>
import { computed, reactive, ref } from 'vue'
import {
  Button as CButton,
  Card as CCard,
  ConfigProvider as CConfigProvider,
  Drawer as CDrawer,
  Form as CForm,
  FormItem as CFormItem,
  Input as CInput,
  Message,
  PageHeader as CPageHeader,
  Section as CSection,
  Space as CSpace,
  Split as CSplit,
  Switch as CSwitch,
  Table as CTable,
  Tree as CTree,
  cedarEnUS,
} from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/style'

const splitSize = ref(0.28)
const selectedNodes = ref(['east-sh'])
const drawerOpen = ref(false)
const editForm = reactive({ key: '', name: '', threshold: '' })

const treeData = [
  { label: 'East Region', value: 'east', children: [{ label: 'Shanghai Superchargers', value: 'east-sh' }, { label: 'Jiangsu Swap Hubs', value: 'east-js' }] },
  { label: 'South Region', value: 'south', children: [{ label: 'Greater Bay Corridor', value: 'south-gd' }] },
]

const rules = ref([
  { key: 'R-01', node: 'east-sh', name: 'Cable thermal derating protection', threshold: '>= 85C derate to 50%', enabled: true },
  { key: 'R-02', node: 'east-sh', name: 'Evening peak dynamic service fee', threshold: '+0.15 USD/kWh', enabled: true },
  { key: 'R-03', node: 'east-js', name: 'Overnight battery SOC balancing', threshold: '01:00 target 92%', enabled: true },
  { key: 'R-04', node: 'south-gd', name: 'Queue overflow redirect alert', threshold: 'Queue >= 4 vehicles', enabled: false },
])

const activeNode = computed(() => String(selectedNodes.value?.[0] || 'east-sh'))
const scopedRules = computed(() => rules.value.filter((r) => r.node === activeNode.value || r.node.startsWith(`${activeNode.value}-`)))

function openEdit(row) {
  Object.assign(editForm, { key: row.key, name: row.name, threshold: row.threshold })
  drawerOpen.value = true
}
function saveRule() {
  const target = rules.value.find((r) => r.key === editForm.key)
  if (target) target.threshold = editForm.threshold
  drawerOpen.value = false
  Message.success('Policy threshold updated')
}
</script>

<template>
  <c-config-provider :locale="cedarEnUS">
    <c-space direction="column" block size="lg">
      <c-page-header title="Regional Policy Engine" subtitle="Tree-scoped protection thresholds and inline rule toggles" :show-back="false" />

      <c-card>
        <c-split v-model:size="splitSize" min="180px" style="min-height: 280px; width: 100%" aria-label="Resize category tree">
          <template #first>
            <c-section title="Cluster Directory">
              <c-tree v-model:selected-values="selectedNodes" :data="treeData" :default-expanded-values="['east', 'south']" />
            </c-section>
          </template>
          <template #second>
            <c-space direction="column" block size="md" style="padding-left: 16px">
              <c-section :title="`Active Scope: ${activeNode}`">
                <c-table
                  row-key="key"
                  :data="scopedRules"
                  :pagination="false"
                  :columns="[
                    { title: 'Rule ID', dataIndex: 'key' },
                    { title: 'Policy Name', dataIndex: 'name' },
                    { title: 'Threshold', dataIndex: 'threshold' },
                    { title: 'Enabled', slotName: 'enabled' },
                    { title: 'Action', slotName: 'actions' },
                  ]"
                >
                  <template #enabled="{ record }">
                    <c-switch v-model="record.enabled" />
                  </template>
                  <template #actions="{ record }">
                    <c-button size="sm" variant="outline" @click="openEdit(record)">Edit Threshold</c-button>
                  </template>
                </c-table>
              </c-section>
            </c-space>
          </template>
        </c-split>
      </c-card>

      <c-drawer v-model:open="drawerOpen" :width="380" @confirm="saveRule" unmount-on-close>
        <template #title>Edit Policy · {{ editForm.key }}</template>
        <c-form :model="editForm" layout="vertical">
          <c-form-item label="Policy Name"><c-input :model-value="editForm.name" disabled /></c-form-item>
          <c-form-item label="Threshold Expression" required><c-input v-model="editForm.threshold" /></c-form-item>
        </c-form>
      </c-drawer>
    </c-space>
  </c-config-provider>
</template>
