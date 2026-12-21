<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const category = ref('all')

const scenarios = [
  { slug: 'dashboard', group: 'base', tag: '看板', title: '工作台看板', summary: 'KPI 指标联动、各业务线执行进度与待办告警直达处置。', comps: 'Statistic · ProgressGroup · Section' },
  { slug: 'list', group: 'base', tag: '列表', title: '查询列表页', summary: 'FilterForm 折叠筛选、多选批量操作、列管理与抽屉快编。', comps: 'FilterForm · Table · TableColumnManager' },
  { slug: 'card', group: 'base', tag: '卡片', title: '资源卡片页', summary: '场站/设备状态卡片网格、标签溢出折叠与单卡快捷巡检。', comps: 'Card · OverflowList · Drawer' },
  { slug: 'detail', group: 'base', tag: '详情', title: '业务详情页', summary: '对象头部状态与主操作、生命周期步骤、分组描述与审计轨迹。', comps: 'PageHeader · Descriptions · Timeline' },
  { slug: 'form', group: 'base', tag: '表单', title: '分步表单页', summary: '分步校验、人员与周期选择、本地草稿恢复及提交确认重试。', comps: 'Steps · Form · PeopleSelect · DateRange' },
  { slug: 'result', group: 'base', tag: '反馈', title: '结果与异常页', summary: '提交成功反馈、403 无权限引导、服务异常重试与空结果恢复。', comps: 'Result · Empty' },
  { slug: 'alarm', group: 'biz', tag: '运维', title: '告警与工单运维', summary: '分级告警监控台、抽屉式工单指派转派与全链路处置时间线。', comps: 'Alert · Table · Drawer · PeopleSelect' },
  { slug: 'approval', group: 'biz', tag: '流程', title: '审批与流程流转', summary: '待办/已办视图切换、Split 主从单据核对、节点进度与审批意见。', comps: 'Tabs · Split · Steps · Descriptions' },
  { slug: 'warehouse', group: 'biz', tag: '资产', title: '仓配与资产流转', summary: '在库/在途资产统计、备件库存台账、新建调拨流转单与附件上传。', comps: 'Statistic · Tabs · Table · Upload' },
  { slug: 'strategy', group: 'biz', tag: '配置', title: '树形分类与策略配置', summary: '可拖拽左树右表联动、规则行内启停开关与阈值参数抽屉配置。', comps: 'Split · Tree · Switch · Drawer' },
  { slug: 'schedule', group: 'biz', tag: '排期', title: '巡检计划与排期', summary: '可视化日历排班视图、班组筛选及巡检任务快捷排期指派。', comps: 'Scheduler · Dialog · PeopleSelect' },
]

const visibleScenarios = computed(() =>
  category.value === 'all' ? scenarios : scenarios.filter((item) => item.group === category.value),
)

function open(slug) {
  const prefix = route.path.startsWith('/en-US/') ? '/en-US' : '/zh-CN'
  router.push(`${prefix}/practices/${slug}/`)
}
</script>

<template>
  <c-space direction="column" block size="lg">
    <c-page-header
      title="业务场景导航"
      subtitle="覆盖通用中后台与高频运维、审批、仓配、策略配置与排班场景"
      :show-back="false"
    >
      <template #extra>
        <c-radio-group
          v-model="category"
          variant="enclosed"
          :options="[
            { label: '全部 (11)', value: 'all' },
            { label: '通用基础 (6)', value: 'base' },
            { label: '核心业务 (5)', value: 'biz' },
          ]"
        />
      </template>
    </c-page-header>

    <c-grid :cols="{ xs: 1, md: 2, lg: 3 }" :col-gap="16" :row-gap="16">
      <c-grid-item v-for="item in visibleScenarios" :key="item.slug">
        <c-card :title="item.title" :description="item.summary">
          <template #title-action>
            <c-tag :color="item.group === 'biz' ? 'brand' : 'gray'">{{ item.tag }}</c-tag>
          </template>
          <c-typography-text type="secondary">{{ item.comps }}</c-typography-text>
          <template #footer>
            <c-button status="primary" variant="outline" @click="open(item.slug)">查看场景与示例</c-button>
          </template>
        </c-card>
      </c-grid-item>
    </c-grid>
  </c-space>
</template>
