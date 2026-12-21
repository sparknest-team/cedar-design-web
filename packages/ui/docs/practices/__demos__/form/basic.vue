<script setup>
import { computed, reactive, ref } from 'vue'
import { Message } from '@cedar-design/ui-vue'
import { usePracticeData } from '../shared/usePracticeData.js'
import { usePracticeNavigation } from '../shared/usePracticeNavigation.js'

const { workspace, savedDraft } = usePracticeData()
const { go } = usePracticeNavigation()

const step = ref(0)
const simulateFail = ref(false)
const submitError = ref('')
const createdKey = ref('')

const people = [
  { label: '孟帅（平台架构组）', value: '孟帅' },
  { label: '吴甲明（体验设计组）', value: '吴甲明' },
  { label: '陈琳（场站运营组）', value: '陈琳' },
]

const form = reactive({
  name: '',
  owner: '孟帅',
  category: '工程研发',
  budget: 36000,
  period: ['2026-12-22', '2027-01-15'],
  description: '',
})

const summaryItems = computed(() => [
  { label: '项目名称', value: form.name || '-' },
  { label: '负责人', value: form.owner || '-' },
  { label: '业务类型', value: form.category },
  { label: '预算金额', value: `${Number(form.budget).toLocaleString('zh-CN')} 元` },
  { label: '执行周期', value: Array.isArray(form.period) ? form.period.join(' 至 ') : '-' },
])

function saveDraft() {
  savedDraft.value = { ...form, period: [...(form.period || [])] }
  Message.success('草稿已保存，刷新后可一键恢复')
}
function restoreDraft() {
  if (!savedDraft.value) return
  Object.assign(form, savedDraft.value)
  Message.info('已恢复上次保存的草稿')
}
function nextStep() {
  if (step.value === 0 && (!form.name.trim() || !form.owner)) {
    return Message.warning('请完整填写项目名称与负责人')
  }
  if (step.value === 1 && (Number(form.budget) < 0 || !form.period?.length)) {
    return Message.warning('请设置合理的预算金额与执行周期')
  }
  submitError.value = ''
  step.value += 1
}
function submitForm() {
  if (simulateFail.value) {
    submitError.value = '网关超时：模拟提交失败，关闭开关后可直接重试'
    return
  }
  const saved = workspace.save({
    name: form.name.trim(),
    owner: form.owner,
    category: form.category,
    budget: Number(form.budget),
    startDate: form.period[0],
    dueDate: form.period[1],
    description: form.description || '通过分步表单创建',
  })
  savedDraft.value = null
  submitError.value = ''
  createdKey.value = saved?.key || 'P-1008'
  step.value = 3
}
function resetAll() {
  form.name = ''
  form.description = ''
  step.value = 0
}
</script>

<template>
  <c-space direction="column" block size="lg">
    <c-page-header title="立项分步申请" subtitle="分阶段校验、草稿恢复与确认页失败重试" :show-back="false">
      <template #extra>
        <c-space v-if="step < 3">
          <c-button v-if="savedDraft" variant="outline" @click="restoreDraft">恢复已存草稿</c-button>
          <c-button variant="outline" @click="saveDraft">保存草稿</c-button>
        </c-space>
      </template>
    </c-page-header>

    <c-card>
      <c-steps :model-value="step + 1" :status="step === 3 ? 'finish' : 'process'">
        <c-step description="名称与归属">基础信息</c-step>
        <c-step description="排期与经费">周期与预算</c-step>
        <c-step description="提交前复核">核对提交</c-step>
        <c-step description="流程回执">办理完成</c-step>
      </c-steps>
    </c-card>

    <c-card v-if="step === 0" title="第一步：填写基础信息">
      <c-form :model="form" layout="vertical">
        <c-form-item label="项目名称" required>
          <c-input v-model="form.name" placeholder="例如：华东换电站冬季巡检专项" clearable />
        </c-form-item>
        <c-grid :cols="{ xs: 1, md: 2 }" :col-gap="16">
          <c-grid-item>
            <c-form-item label="项目负责人" required>
              <c-people-select v-model="form.owner" :options="people" placeholder="选择负责人" />
            </c-form-item>
          </c-grid-item>
          <c-grid-item>
            <c-form-item label="业务类型">
              <c-select
                v-model="form.category"
                :options="[
                  { label: '工程研发', value: '工程研发' },
                  { label: '现场运营', value: '现场运营' },
                  { label: '设计体验', value: '设计体验' },
                ]"
              />
            </c-form-item>
          </c-grid-item>
        </c-grid>
        <c-form-item label="立项说明">
          <c-textarea v-model="form.description" placeholder="简述交付目标与验收口径" />
        </c-form-item>
      </c-form>
      <template #footer>
        <c-button status="primary" variant="default" @click="nextStep">下一步：周期与预算</c-button>
      </template>
    </c-card>

    <c-card v-else-if="step === 1" title="第二步：设置周期与预算">
      <c-form :model="form" layout="vertical">
        <c-grid :cols="{ xs: 1, md: 2 }" :col-gap="16">
          <c-grid-item>
            <c-form-item label="预算金额 (元)" required>
              <c-input-number v-model="form.budget" :min="0" :step="2000" />
            </c-form-item>
          </c-grid-item>
          <c-grid-item>
            <c-form-item label="起止日期" required>
              <c-date-range v-model="form.period" />
            </c-form-item>
          </c-grid-item>
        </c-grid>
      </c-form>
      <template #footer>
        <c-space>
          <c-button variant="outline" @click="step = 0">上一步</c-button>
          <c-button status="primary" variant="default" @click="nextStep">下一步：核对提交</c-button>
        </c-space>
      </template>
    </c-card>

    <c-card v-else-if="step === 2" title="第三步：核对立项摘要">
      <c-space direction="column" block size="md">
        <c-alert v-if="submitError" status="danger" :title="submitError" />
        <c-descriptions :data="summaryItems" :column="{ xs: 1, md: 2 }" />
        <c-checkbox v-model="simulateFail">模拟服务端超时失败（验证就地重试）</c-checkbox>
      </c-space>
      <template #footer>
        <c-space>
          <c-button variant="outline" @click="step = 1">返回修改</c-button>
          <c-button status="primary" variant="default" @click="submitForm">确认提交</c-button>
        </c-space>
      </template>
    </c-card>

    <c-card v-else>
      <c-result status="success" title="立项申请已提交" :subtitle="`单据编号 ${createdKey} 已生成并自动清理本地草稿`">
        <template #extra>
          <c-space>
            <c-button variant="outline" @click="resetAll">继续新建</c-button>
            <c-button status="primary" variant="default" @click="go('detail')">查看详情页</c-button>
          </c-space>
        </template>
      </c-result>
    </c-card>
  </c-space>
</template>
