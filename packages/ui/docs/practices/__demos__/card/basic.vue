<script setup>
import { computed, reactive, ref } from 'vue'
import { Message } from '@cedar-design/ui-vue'

const keyword = ref('')
const statusFilter = ref('all')
const onlyStar = ref(false)
const drawerOpen = ref(false)
const activeCard = reactive({ id: '', name: '', limitKw: 480 })

const cards = ref([
  { id: 'GW-01', name: '上海嘉定充换电综合网关', status: '在线', load: 78, limitKw: 640, starred: true, tags: ['V2G', '液冷超充', '四代站', '峰谷调度'] },
  { id: 'GW-02', name: '南京河西储能微网节点', status: '在线', load: 52, limitKw: 480, starred: false, tags: ['光储充', '虚拟电厂', '自动巡检'] },
  { id: 'GW-03', name: '广州白云机场快充集群', status: '高负载', load: 93, limitKw: 720, starred: true, tags: ['液冷超充', '重点保障', '双路供电', '视频联动'] },
  { id: 'GW-04', name: '深圳宝安园区边缘网关', status: '升级中', load: 15, limitKw: 360, starred: false, tags: ['FOTA', '边缘计算'] },
])

const filtered = computed(() =>
  cards.value.filter((c) => {
    const hitKw = !keyword.value.trim() || c.name.includes(keyword.value.trim()) || c.id.includes(keyword.value.trim())
    const hitSt = statusFilter.value === 'all' || c.status === statusFilter.value
    const hitStar = !onlyStar.value || c.starred
    return hitKw && hitSt && hitStar
  }),
)

function openTune(item) {
  Object.assign(activeCard, { id: item.id, name: item.name, limitKw: item.limitKw })
  drawerOpen.value = true
}
function saveTune() {
  const target = cards.value.find((c) => c.id === activeCard.id)
  if (target) target.limitKw = activeCard.limitKw
  drawerOpen.value = false
  Message.success(`已更新 ${activeCard.id} 功率上限为 ${activeCard.limitKw} kW`)
}
</script>

<template>
  <c-space direction="column" block size="lg">
    <c-page-header title="边缘网关资源库" subtitle="可视化卡片浏览设备实时负载、协议标签与功率调控" :show-back="false">
      <template #extra>
        <c-checkbox v-model="onlyStar">仅看重点关注</c-checkbox>
      </template>
    </c-page-header>

    <c-space wrap align="center">
      <c-search v-model="keyword" placeholder="搜索网关名称或编号" style="width: 260px" clearable />
      <c-radio-group
        v-model="statusFilter"
        variant="enclosed"
        :options="[
          { label: '全部', value: 'all' },
          { label: '在线', value: '在线' },
          { label: '高负载', value: '高负载' },
          { label: '升级中', value: '升级中' },
        ]"
      />
    </c-space>

    <c-empty v-if="!filtered.length" description="未找到匹配的网关资源" />

    <c-grid v-else :cols="{ xs: 1, md: 2 }" :col-gap="16" :row-gap="16">
      <c-grid-item v-for="item in filtered" :key="item.id">
        <c-card :title="item.name" :subtitle="item.id">
          <template #title-action>
            <c-tag :color="item.status === '高负载' ? 'red' : item.status === '升级中' ? 'orange' : 'green'">
              {{ item.status }}
            </c-tag>
          </template>
          <c-space direction="column" block size="sm">
            <c-typography-text type="secondary">实时负载率 ({{ item.load }}%) · 上限 {{ item.limitKw }} kW</c-typography-text>
            <c-progress :percent="item.load" :status="item.load > 85 ? 'danger' : 'primary'" />
            <c-overflow-list>
              <c-tag v-for="tag in item.tags" :key="tag" size="sm">{{ tag }}</c-tag>
            </c-overflow-list>
          </c-space>
          <template #footer>
            <c-space>
              <c-button size="sm" variant="outline" @click="item.starred = !item.starred">
                {{ item.starred ? '取消关注' : '重点关注' }}
              </c-button>
              <c-button size="sm" status="primary" variant="default" @click="openTune(item)">功率调控</c-button>
            </c-space>
          </template>
        </c-card>
      </c-grid-item>
    </c-grid>

    <c-drawer v-model:open="drawerOpen" :width="360" @confirm="saveTune" unmount-on-close>
      <template #title>功率上限调控 · {{ activeCard.id }}</template>
      <c-form :model="activeCard" layout="vertical">
        <c-form-item label="网关名称">
          <c-input :model-value="activeCard.name" disabled />
        </c-form-item>
        <c-form-item label="最大允许输出功率 (kW)">
          <c-input-number v-model="activeCard.limitKw" :min="100" :max="1200" :step="20" />
        </c-form-item>
      </c-form>
    </c-drawer>
  </c-space>
</template>
