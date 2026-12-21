<script setup>
import { computed, reactive, ref } from 'vue'
import { Message } from '@cedar-design/ui-vue'

const dialogOpen = ref(false)

const stocks = ref([
  { sku: 'SP-101', name: '液冷超充枪线总成', warehouse: '上海嘉定中心仓', stock: 18, safe: 10 },
  { sku: 'SP-102', name: '换电站激光定位传感器', warehouse: '上海嘉定中心仓', stock: 4, safe: 8 },
  { sku: 'SP-103', name: '边缘通讯网关模组 5G', warehouse: '深圳光明区域仓', stock: 26, safe: 12 },
])

const transfers = ref([
  { id: 'TR-501', skuName: '液冷超充枪线总成', target: '苏州工业园站', qty: 2, status: '运输在途' },
  { id: 'TR-500', skuName: '边缘通讯网关模组 5G', target: '广州天河超充站', qty: 3, status: '已签收' },
])

const files = ref([{ uid: 'f-1', name: '出库质检单-202612.pdf', status: 'success', percent: 100 }])
const form = reactive({ sku: 'SP-101', target: '杭州未来科技城站', qty: 2 })

const totalStock = computed(() => stocks.value.reduce((sum, s) => sum + s.stock, 0))
const lowStockCount = computed(() => stocks.value.filter((s) => s.stock < s.safe).length)
const inTransitCount = computed(() => transfers.value.filter((t) => t.status === '运输在途').length)

function submitTransfer() {
  const item = stocks.value.find((s) => s.sku === form.sku)
  if (!item || form.qty > item.stock) {
    return Message.warning('调拨数量超出当前可用库存')
  }
  item.stock -= form.qty
  transfers.value.unshift({
    id: `TR-${501 + transfers.value.length}`,
    skuName: item.name,
    target: form.target,
    qty: form.qty,
    status: '运输在途',
  })
  dialogOpen.value = false
  Message.success('调拨出库单已创建，库存已同步扣减')
}
function confirmReceive(record) {
  record.status = '已签收'
  Message.success(`${record.id} 已确认签收`)
}
</script>

<template>
  <c-space direction="column" block size="lg">
    <c-page-header title="备件仓配与流转台账" subtitle="多仓实时库存水位、安全预警与跨站调拨管理" :show-back="false">
      <template #extra>
        <c-button status="primary" variant="default" @click="dialogOpen = true">发起跨站调拨</c-button>
      </template>
    </c-page-header>

    <c-grid :cols="{ xs: 1, md: 3 }" :col-gap="16" :row-gap="16">
      <c-grid-item>
        <c-card><c-statistic title="在库备件总量 (件)" :value="totalStock" /></c-card>
      </c-grid-item>
      <c-grid-item>
        <c-card><c-statistic title="低库存预警品类" :value="lowStockCount" /></c-card>
      </c-grid-item>
      <c-grid-item>
        <c-card><c-statistic title="在途调拨流转单" :value="inTransitCount" /></c-card>
      </c-grid-item>
    </c-grid>

    <c-card>
      <c-tabs default-value="stock" tab-list-aria-label="仓配台账">
        <c-tab-pane name="stock" title="实时库存台账">
          <c-table
            row-key="sku"
            :data="stocks"
            :pagination="false"
            :columns="[
              { title: '备件编码', dataIndex: 'sku' },
              { title: '备件名称', dataIndex: 'name' },
              { title: '所在仓库', dataIndex: 'warehouse' },
              { title: '当前库存 / 安全水位', slotName: 'level' },
            ]"
          >
            <template #level="{ record }">
              <c-space align="center">
                <c-typography-text>{{ record.stock }} / {{ record.safe }}</c-typography-text>
                <c-tag :color="record.stock < record.safe ? 'red' : 'green'">
                  {{ record.stock < record.safe ? '需补货' : '水位充足' }}
                </c-tag>
              </c-space>
            </template>
          </c-table>
        </c-tab-pane>

        <c-tab-pane name="transfer" title="调拨流转记录">
          <c-table
            row-key="id"
            :data="transfers"
            :pagination="false"
            :columns="[
              { title: '流转单号', dataIndex: 'id' },
              { title: '调拨备件', dataIndex: 'skuName' },
              { title: '接收场站', dataIndex: 'target' },
              { title: '数量', dataIndex: 'qty' },
              { title: '状态', slotName: 'status' },
              { title: '操作', slotName: 'actions' },
            ]"
          >
            <template #status="{ record }">
              <c-tag :color="record.status === '已签收' ? 'green' : 'brand'">{{ record.status }}</c-tag>
            </template>
            <template #actions="{ record }">
              <c-button v-if="record.status !== '已签收'" size="sm" variant="outline" @click="confirmReceive(record)">
                确认签收
              </c-button>
            </template>
          </c-table>
        </c-tab-pane>
      </c-tabs>
    </c-card>

    <c-dialog v-model:open="dialogOpen" title="新建备件调拨单" @confirm="submitTransfer" unmount-on-close>
      <c-form :model="form" layout="vertical">
        <c-form-item label="选择出库备件" required>
          <c-select
            v-model="form.sku"
            :options="stocks.map((s) => ({ label: `${s.name} (余 ${s.stock})`, value: s.sku }))"
          />
        </c-form-item>
        <c-form-item label="目标场站" required>
          <c-select
            v-model="form.target"
            :options="[
              { label: '杭州未来科技城站', value: '杭州未来科技城站' },
              { label: '苏州工业园站', value: '苏州工业园站' },
            ]"
          />
        </c-form-item>
        <c-form-item label="调拨数量" required>
          <c-input-number v-model="form.qty" :min="1" :max="50" />
        </c-form-item>
        <c-form-item label="出库单 / 装箱附件">
          <c-upload v-model="files" :max-files="3" />
        </c-form-item>
      </c-form>
    </c-dialog>
  </c-space>
</template>
