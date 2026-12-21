<script setup>
import { computed, reactive, ref } from 'vue'
import {
  Button as CButton,
  Card as CCard,
  ConfigProvider as CConfigProvider,
  Dialog as CDialog,
  Form as CForm,
  FormItem as CFormItem,
  Grid as CGrid,
  GridItem as CGridItem,
  InputNumber as CInputNumber,
  Message,
  PageHeader as CPageHeader,
  Select as CSelect,
  Space as CSpace,
  Statistic as CStatistic,
  TabPane as CTabPane,
  Table as CTable,
  Tabs as CTabs,
  Tag as CTag,
  TypographyText as CTypographyText,
  Upload as CUpload,
  cedarEnUS,
} from '@cedar-design/ui-vue'
import '@cedar-design/ui-vue/style'

const dialogOpen = ref(false)
const stocks = ref([
  { sku: 'SP-101', name: 'Liquid-Cooled Cable Assembly', warehouse: 'Jiading Central', stock: 18, safe: 10 },
  { sku: 'SP-102', name: 'Laser Alignment Sensor', warehouse: 'Jiading Central', stock: 4, safe: 8 },
  { sku: 'SP-103', name: '5G Edge Gateway Module', warehouse: 'Shenzhen Regional', stock: 26, safe: 12 },
])
const transfers = ref([
  { id: 'TR-501', skuName: 'Liquid-Cooled Cable Assembly', target: 'Suzhou Park Hub', qty: 2, status: 'In transit' },
  { id: 'TR-500', skuName: '5G Edge Gateway Module', target: 'Guangzhou Hub', qty: 3, status: 'Received' },
])
const files = ref([{ uid: 'f-1', name: 'packing-inspection.pdf', status: 'success', percent: 100 }])
const form = reactive({ sku: 'SP-101', target: 'Hangzhou Tech Hub', qty: 2 })

const totalStock = computed(() => stocks.value.reduce((s, i) => s + i.stock, 0))
const lowStock = computed(() => stocks.value.filter((i) => i.stock < i.safe).length)
const inTransit = computed(() => transfers.value.filter((t) => t.status === 'In transit').length)

function submitTransfer() {
  const item = stocks.value.find((s) => s.sku === form.sku)
  if (!item || form.qty > item.stock) return Message.warning('Transfer quantity exceeds available stock')
  item.stock -= form.qty
  transfers.value.unshift({
    id: `TR-${501 + transfers.value.length}`,
    skuName: item.name,
    target: form.target,
    qty: form.qty,
    status: 'In transit',
  })
  dialogOpen.value = false
  Message.success('Transfer order created')
}
</script>

<template>
  <c-config-provider :locale="cedarEnUS">
    <c-space direction="column" block size="lg">
      <c-page-header title="Warehouse & Asset Flow" subtitle="Safety stock alerts, outbound transfers and receipt tracking" :show-back="false">
        <template #extra>
          <c-button status="primary" variant="default" @click="dialogOpen = true">New Transfer</c-button>
        </template>
      </c-page-header>

      <c-grid :cols="{ xs: 1, md: 3 }" :col-gap="16" :row-gap="16">
        <c-grid-item><c-card><c-statistic title="Total Units in Stock" :value="totalStock" /></c-card></c-grid-item>
        <c-grid-item><c-card><c-statistic title="Low-Stock SKUs" :value="lowStock" /></c-card></c-grid-item>
        <c-grid-item><c-card><c-statistic title="In-Transit Orders" :value="inTransit" /></c-card></c-grid-item>
      </c-grid>

      <c-card>
        <c-tabs default-value="stock" tab-list-aria-label="Warehouse ledgers">
          <c-tab-pane name="stock" title="Stock Ledger">
            <c-table
              row-key="sku"
              :data="stocks"
              :pagination="false"
              :columns="[
                { title: 'SKU', dataIndex: 'sku' },
                { title: 'Part Name', dataIndex: 'name' },
                { title: 'Warehouse', dataIndex: 'warehouse' },
                { title: 'Stock / Safety', slotName: 'level' },
              ]"
            >
              <template #level="{ record }">
                <c-space align="center">
                  <c-typography-text>{{ record.stock }} / {{ record.safe }}</c-typography-text>
                  <c-tag :color="record.stock < record.safe ? 'red' : 'green'">{{ record.stock < record.safe ? 'Reorder' : 'Healthy' }}</c-tag>
                </c-space>
              </template>
            </c-table>
          </c-tab-pane>
          <c-tab-pane name="transfer" title="Transfer Orders">
            <c-table
              row-key="id"
              :data="transfers"
              :pagination="false"
              :columns="[
                { title: 'Order ID', dataIndex: 'id' },
                { title: 'Part', dataIndex: 'skuName' },
                { title: 'Destination', dataIndex: 'target' },
                { title: 'Qty', dataIndex: 'qty' },
                { title: 'Status', slotName: 'status' },
                { title: 'Action', slotName: 'actions' },
              ]"
            >
              <template #status="{ record }">
                <c-tag :color="record.status === 'Received' ? 'green' : 'brand'">{{ record.status }}</c-tag>
              </template>
              <template #actions="{ record }">
                <c-button v-if="record.status !== 'Received'" size="sm" variant="outline" @click="record.status = 'Received'">Confirm Receipt</c-button>
              </template>
            </c-table>
          </c-tab-pane>
        </c-tabs>
      </c-card>

      <c-dialog v-model:open="dialogOpen" title="Create Transfer Order" @confirm="submitTransfer" unmount-on-close>
        <c-form :model="form" layout="vertical">
          <c-form-item label="Spare Part" required>
            <c-select v-model="form.sku" :options="stocks.map((s) => ({ label: `${s.name} (${s.stock} left)`, value: s.sku }))" />
          </c-form-item>
          <c-form-item label="Destination Hub" required>
            <c-select v-model="form.target" :options="[{ label: 'Hangzhou Tech Hub', value: 'Hangzhou Tech Hub' }, { label: 'Suzhou Park Hub', value: 'Suzhou Park Hub' }]" />
          </c-form-item>
          <c-form-item label="Quantity" required>
            <c-input-number v-model="form.qty" :min="1" :max="50" />
          </c-form-item>
          <c-form-item label="Packing Attachment">
            <c-upload v-model="files" :max-files="3" />
          </c-form-item>
        </c-form>
      </c-dialog>
    </c-space>
  </c-config-provider>
</template>
