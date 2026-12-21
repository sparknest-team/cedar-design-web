<script setup>
import { computed, reactive, ref } from 'vue'
import { Input, Message, Select } from '@cedar-design/ui-vue'

const filter = ref({ keyword: '', region: undefined, status: undefined })
const applied = ref({ keyword: '', region: undefined, status: undefined })
const selected = ref([])
const page = ref(1)
const drawerOpen = ref(false)
const colMgrOpen = ref(false)

const rows = ref([
  { key: 'ST-201', name: '上海虹桥枢纽换电站', region: '华东', owner: '孟帅', bays: 21, status: '运行中' },
  { key: 'ST-202', name: '苏州工业园超充站', region: '华东', owner: '吴甲明', bays: 12, status: '建设中' },
  { key: 'ST-203', name: '深圳湾科技园换电站', region: '华南', owner: '陈琳', bays: 21, status: '运行中' },
  { key: 'ST-204', name: '广州琶洲会展超充站', region: '华南', owner: '孟帅', bays: 16, status: '维护中' },
  { key: 'ST-205', name: '杭州未来科技城站', region: '华东', owner: '陈琳', bays: 21, status: '运行中' },
])

const fields = [
  { component: Input, field: 'keyword', label: '关键词', props: { placeholder: '站名 / 编号 / 负责人', clearable: true } },
  {
    component: Select,
    field: 'region',
    label: '所属区域',
    props: { clearable: true, placeholder: '全部区域', options: [{ label: '华东', value: '华东' }, { label: '华南', value: '华南' }] },
  },
  {
    component: Select,
    field: 'status',
    label: '运行状态',
    props: {
      clearable: true,
      placeholder: '全部状态',
      options: [{ label: '运行中', value: '运行中' }, { label: '建设中', value: '建设中' }, { label: '维护中', value: '维护中' }],
    },
  },
]

const allColumns = [
  { title: '编号', dataIndex: 'key' },
  { title: '场站名称', dataIndex: 'name' },
  { title: '区域', dataIndex: 'region' },
  { title: '负责人', dataIndex: 'owner' },
  { title: '仓位/终端数', dataIndex: 'bays' },
  { title: '状态', slotName: 'status' },
  { title: '操作', slotName: 'actions' },
]
const visibleKeys = ref(['key', 'name', 'region', 'owner', 'bays', 'status', 'actions'])
const columns = computed(() => allColumns.filter((col) => visibleKeys.value.includes(col.dataIndex || col.slotName)))

const filtered = computed(() =>
  rows.value.filter((row) => {
    const kw = applied.value.keyword?.trim()
    const hitKw = !kw || [row.key, row.name, row.owner].some((v) => v.includes(kw))
    const hitRegion = !applied.value.region || row.region === applied.value.region
    const hitStatus = !applied.value.status || row.status === applied.value.status
    return hitKw && hitRegion && hitStatus
  }),
)
const pageRows = computed(() => filtered.value.slice((page.value - 1) * 4, page.value * 4))

const draft = reactive({ key: '', name: '', region: '华东', owner: '孟帅', bays: 16, status: '建设中' })

function search() {
  applied.value = { ...filter.value }
  page.value = 1
  selected.value = []
}
function reset() {
  filter.value = { keyword: '', region: undefined, status: undefined }
  search()
}
function openEdit(row) {
  Object.assign(draft, row || { key: '', name: '', region: '华东', owner: '孟帅', bays: 16, status: '建设中' })
  drawerOpen.value = true
}
function saveRow() {
  if (!draft.name.trim()) return Message.warning('请输入场站名称')
  if (draft.key) {
    const target = rows.value.find((r) => r.key === draft.key)
    if (target) Object.assign(target, draft)
  } else {
    rows.value.unshift({ ...draft, key: `ST-${200 + rows.value.length + 1}` })
  }
  drawerOpen.value = false
  Message.success('台账已保存')
}
function batchOnline() {
  rows.value.forEach((r) => {
    if (selected.value.includes(r.key)) r.status = '运行中'
  })
  Message.success(`已批量上线 ${selected.value.length} 座场站`)
  selected.value = []
}
function removeRow(key) {
  rows.value = rows.value.filter((r) => r.key !== key)
  Message.info(`已归档 ${key}`)
}
function handleMore(val) {
  if (val === 'csv') Message.success(`已导出当前筛选的 ${filtered.value.length} 条记录`)
  if (val === 'cols') colMgrOpen.value = true
}
</script>

<template>
  <c-space direction="column" block size="lg">
    <c-page-header title="场站资产台账" subtitle="FilterForm 组合筛选、批量运维与抽屉编辑" :show-back="false">
      <template #extra>
        <c-split-button placement="bottom-end" @click="openEdit()" @select="handleMore">
          新建场站
          <template #content>
            <c-menu-option label="导出筛选 CSV" value="csv" />
            <c-menu-option label="显示列配置" value="cols" />
          </template>
        </c-split-button>
      </template>
    </c-page-header>

    <c-card>
      <c-filter-form v-model="filter" :fields="fields" :collapsible="false">
        <template #actions>
          <c-button variant="outline" @click="reset">重置</c-button>
          <c-button status="primary" variant="default" @click="search">查询</c-button>
        </template>
      </c-filter-form>
    </c-card>

    <c-section :title="`查询结果 (${filtered.length})`">
      <template #extra>
        <c-button size="sm" :disabled="!selected.length" @click="batchOnline">
          批量设为运行中 ({{ selected.length }})
        </c-button>
      </template>
      <c-card>
        <c-table
          v-model:selected-keys="selected"
          row-key="key"
          :columns="columns"
          :data="pageRows"
          :pagination="false"
          :row-selection="{ type: 'checkbox', showCheckedAll: true }"
        >
          <template #status="{ record }">
            <c-tag :color="record.status === '运行中' ? 'green' : record.status === '维护中' ? 'orange' : 'blue'">
              {{ record.status }}
            </c-tag>
          </template>
          <template #actions="{ record }">
            <c-space>
              <c-button size="sm" variant="outline" @click="openEdit(record)">编辑</c-button>
              <c-popconfirm content="确认归档该场站吗？" @confirm="removeRow(record.key)">
                <c-button size="sm" status="danger" variant="outline">归档</c-button>
              </c-popconfirm>
            </c-space>
          </template>
        </c-table>
        <c-empty v-if="!filtered.length" description="暂无匹配场站，请清空筛选重试" />
        <template #footer>
          <c-pagination v-model="page" :total="filtered.length" :page-size="4" />
        </template>
      </c-card>
    </c-section>

    <c-dialog v-model:open="colMgrOpen" title="自定义显示列" @confirm="colMgrOpen = false">
      <c-checkbox-group
        v-model="visibleKeys"
        :options="[
          { label: '编号', value: 'key', disabled: true },
          { label: '场站名称', value: 'name', disabled: true },
          { label: '区域', value: 'region' },
          { label: '负责人', value: 'owner' },
          { label: '仓位/终端数', value: 'bays' },
          { label: '状态', value: 'status' },
          { label: '操作', value: 'actions', disabled: true },
        ]"
      />
    </c-dialog>

    <c-drawer v-model:open="drawerOpen" :width="400" @confirm="saveRow" unmount-on-close>
      <template #title>{{ draft.key ? `编辑 ${draft.key}` : '新建场站' }}</template>
      <c-form :model="draft" layout="vertical">
        <c-form-item label="场站名称" required>
          <c-input v-model="draft.name" placeholder="请输入场站名称" />
        </c-form-item>
        <c-form-item label="所属区域">
          <c-select v-model="draft.region" :options="[{ label: '华东', value: '华东' }, { label: '华南', value: '华南' }]" />
        </c-form-item>
        <c-form-item label="负责人">
          <c-input v-model="draft.owner" />
        </c-form-item>
        <c-form-item label="终端数量">
          <c-input-number v-model="draft.bays" :min="1" :max="60" />
        </c-form-item>
      </c-form>
    </c-drawer>
  </c-space>
</template>
