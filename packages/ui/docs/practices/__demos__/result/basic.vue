<script setup>
import { computed, ref } from 'vue'
import { Message } from '@cedar-design/ui-vue'

const scene = ref('success')

const presets = {
  success: {
    status: 'success',
    title: '配价策略已发布生效',
    subtitle: '单号 PRC-2026-1208 · 已同步下发至华东 42 座场站终端',
    primary: '查看生效场站',
    secondary: '返回策略列表',
  },
  forbidden: {
    status: 'warning',
    title: '403 暂无访问权限',
    subtitle: '当前账号缺少「资产调拨审批 (asset:approve)」角色授权，请联系部门管理员或发起权限申请。',
    primary: '发起权限申请',
    secondary: '返回工作台',
  },
  error: {
    status: 'danger',
    title: '网关状态同步失败',
    subtitle: 'TraceID: 9f82c4e1 · 上游设备指令中心响应超时，请稍后重试。',
    primary: '立即重试',
    secondary: '复制诊断信息',
  },
  notfound: {
    status: 'question',
    title: '404 页面不存在或已迁移',
    subtitle: '你访问的路由地址可能已变更，请从左侧导航重新进入对应业务模块。',
    primary: '回到首页',
    secondary: '打开场景总览',
  },
}

const current = computed(() => presets[scene.value])

function triggerAction(label) {
  Message.info(`已触发动作：${label}`)
}
</script>

<template>
  <c-space direction="column" block size="lg">
    <c-page-header title="结果与异常恢复规范" subtitle="覆盖办理回执、403 无权限、500 故障重试、404 与筛选空态" :show-back="false">
      <template #extra>
        <c-radio-group
          v-model="scene"
          variant="enclosed"
          :options="[
            { label: '办理成功', value: 'success' },
            { label: '403 无权限', value: 'forbidden' },
            { label: '服务异常', value: 'error' },
            { label: '404 丢失', value: 'notfound' },
            { label: '筛选空态', value: 'empty' },
          ]"
        />
      </template>
    </c-page-header>

    <c-card v-if="scene === 'empty'">
      <c-empty description="当前筛选条件下未找到匹配记录">
        <c-button status="primary" variant="outline" @click="triggerAction('清空筛选条件')">清空筛选条件</c-button>
      </c-empty>
    </c-card>

    <c-card v-else>
      <c-result :status="current.status" :title="current.title" :subtitle="current.subtitle">
        <template #extra>
          <c-space>
            <c-button variant="outline" @click="triggerAction(current.secondary)">{{ current.secondary }}</c-button>
            <c-button status="primary" variant="default" @click="triggerAction(current.primary)">{{ current.primary }}</c-button>
          </c-space>
        </template>
      </c-result>
    </c-card>
  </c-space>
</template>
