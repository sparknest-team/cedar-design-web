<script setup>
import { computed, reactive, ref } from 'vue'
import { Message } from '@cedar-design/ui-vue'

const splitSize = ref(0.28)
const selectedNodes = ref(['east-sh'])
const drawerOpen = ref(false)
const editForm = reactive({ key: '', name: '', threshold: '' })

const treeData = [
  {
    label: '华东运营大区',
    value: 'east',
    children: [
      { label: '上海超充集群', value: 'east-sh' },
      { label: '江苏换电集群', value: 'east-js' },
    ],
  },
  {
    label: '华南运营大区',
    value: 'south',
    children: [{ label: '广深高速干线群', value: 'south-gd' }],
  },
]

const nodeLabels = {
  east: '华东运营大区（全量）',
  'east-sh': '上海超充集群',
  'east-js': '江苏换电集群',
  south: '华南运营大区（全量）',
  'south-gd': '广深高速干线群',
}

const rules = ref([
  { key: 'R-01', node: 'east-sh', name: '枪线过温自动降功率保护', threshold: '≥ 85°C 降至 50%', enabled: true },
  { key: 'R-02', node: 'east-sh', name: '晚高峰 18:00-21:00 动态服务费', threshold: '+0.15 元/kWh', enabled: true },
  { key: 'R-03', node: 'east-js', name: '电池仓 SOC 均衡夜间调度', threshold: '01:00 充至 92%', enabled: true },
  { key: 'R-04', node: 'south-gd', name: '节假日排队满员自动短信引导', threshold: '排队 ≥ 4 辆触发', enabled: false },
])

const activeNode = computed(() => String(selectedNodes.value?.[0] || 'east-sh'))
const scopedRules = computed(() =>
  rules.value.filter((r) => r.node === activeNode.value || r.node.startsWith(`${activeNode.value}-`)),
)

function toggleRule(record, val) {
  record.enabled = val
  Message.info(`${record.name} 已${val ? '启用' : '停用'}`)
}
function openEdit(record) {
  Object.assign(editForm, { key: record.key, name: record.name, threshold: record.threshold })
  drawerOpen.value = true
}
function saveRule() {
  const target = rules.value.find((r) => r.key === editForm.key)
  if (target) target.threshold = editForm.threshold
  drawerOpen.value = false
  Message.success('策略阈值已更新下发')
}
</script>

<template>
  <c-space direction="column" block size="lg">
    <c-page-header title="区域策略与规则引擎" subtitle="左树右表联动管理设备保护阈值与运营配价规则" :show-back="false" />

    <c-card>
      <c-split v-model:size="splitSize" min="180px" style="min-height: 300px; width: 100%" aria-label="调整分类树宽度">
        <template #first>
          <c-section title="区域集群目录">
            <c-tree
              v-model:selected-values="selectedNodes"
              :data="treeData"
              :default-expanded-values="['east', 'south']"
            />
          </c-section>
        </template>

        <template #second>
          <c-space direction="column" block size="md" style="padding-left: 16px">
            <c-section :title="`当前作用域：${nodeLabels[activeNode] || activeNode}`">
              <c-table
                row-key="key"
                :data="scopedRules"
                :pagination="false"
                :columns="[
                  { title: '规则编号', dataIndex: 'key' },
                  { title: '策略名称', dataIndex: 'name' },
                  { title: '触发条件 / 阈值', dataIndex: 'threshold' },
                  { title: '启用', slotName: 'enabled' },
                  { title: '操作', slotName: 'actions' },
                ]"
              >
                <template #enabled="{ record }">
                  <c-switch :model-value="record.enabled" @change="(v) => toggleRule(record, v)" />
                </template>
                <template #actions="{ record }">
                  <c-button size="sm" variant="outline" @click="openEdit(record)">调整阈值</c-button>
                </template>
              </c-table>
            </c-section>
          </c-space>
        </template>
      </c-split>
    </c-card>

    <c-drawer v-model:open="drawerOpen" :width="380" @confirm="saveRule" unmount-on-close>
      <template #title>调整策略参数 · {{ editForm.key }}</template>
      <c-form :model="editForm" layout="vertical">
        <c-form-item label="策略名称">
          <c-input :model-value="editForm.name" disabled />
        </c-form-item>
        <c-form-item label="触发条件与执行阈值" required>
          <c-input v-model="editForm.threshold" placeholder="请输入新的阈值表达式" />
        </c-form-item>
      </c-form>
    </c-drawer>
  </c-space>
</template>
