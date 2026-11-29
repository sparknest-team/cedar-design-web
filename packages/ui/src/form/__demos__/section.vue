<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import type { SectionVariant } from '../../section/props'

const copy = {
  text: {
    event: '事件类型',
    level: '事件级别',
    tags: '标签',
    remote: '远程处置SOP',
    section: '现场处置',
    onsite: '现场处置SOP',
    safety: '安全须知',
    points: '处置要点',
    skill: '技能等级',
    certificates: '作业证',
    review: '审核',
    abnormal: '多元异常',
  },
  variants: {
    'heading-line': '标题线',
    plain: '仅标题',
    outline: '描边分区',
  },
  lowVoltage: '低压电工证',
  entryPermit: '进仓许可',
  workAtHeight: '登高证',
  highVoltage: '高压电工证',
  levelThree: '三级',
}

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const sizeOptions = sizes.map((value) => ({ value, label: value.toUpperCase() }))
const size = ref<(typeof sizes)[number]>('md')
const editModeOptions = [
  { value: 'direct' as const, label: '直接编辑' },
  { value: 'click' as const, label: '单击编辑' },
  { value: 'dblclick' as const, label: '双击编辑' },
]
const editMode = ref<(typeof editModeOptions)[number]['value']>('direct')
const variant = ref<SectionVariant>('heading-line')
const itemDivider = ref(true)
const showDetails = ref(true)
const showMarker = ref(true)
const variantOptions = computed(() =>
  (['heading-line', 'plain', 'outline'] as const).map((value) => ({
    value,
    label: copy.variants[value],
  })),
)

const model = reactive({
  event: '',
  level: '3',
  tags: [],
  remote: ['review'],
  onsite: ['review'],
  safety: '',
  points: '1',
  skill: 'L3',
  certificates: ['electric', 'entry', 'height', 'high'],
})
const eventOptions = [
  { value: 'abnormal', label: '多元异常' },
  { value: 'equipment', label: '设备故障' },
  { value: 'network', label: '网络中断' },
  { value: 'power', label: '电力中断' },
  { value: 'sensor', label: '传感器告警' },
]
const levelOptions = [
  { value: '1', label: '一级' },
  { value: '2', label: '二级' },
  { value: '3', label: '三级' },
  { value: '4', label: '四级' },
  { value: '5', label: '五级' },
]
const tagsOptions = [
  { value: 'review', label: '待审核' },
  { value: 'urgent', label: '紧急' },
  { value: 'repeat', label: '重复发生' },
  { value: 'external', label: '外部协作' },
  { value: 'followup', label: '待回访' },
]
const remoteOptions = [
  { value: 'review', label: '复核告警' },
  { value: 'logs', label: '检查日志' },
  { value: 'metrics', label: '核对指标' },
  { value: 'contact', label: '联系值班员' },
  { value: 'dispatch', label: '派发工单' },
]
const onsiteOptions = [
  { value: 'review', label: '现场核验' },
  { value: 'inspect', label: '巡检设备' },
  { value: 'isolate', label: '隔离故障' },
  { value: 'replace', label: '更换部件' },
  { value: 'retest', label: '恢复测试' },
]
const skillOptions = ['L1', 'L2', 'L3', 'L4', 'L5'].map((value) => ({ value, label: value }))
const certificateOptions = computed(() => [
  { value: 'electric', label: copy.lowVoltage },
  { value: 'entry', label: copy.entryPermit },
  { value: 'height', label: copy.workAtHeight },
  { value: 'high', label: copy.highVoltage },
  { value: 'welding', label: '焊接作业证' },
])
</script>

<template>
  <div data-form-section-demo="variants">
    <c-form layout="vertical">
      <c-form-item label="表单尺寸">
        <c-radio-group v-model="size" :options="sizeOptions" aria-label="表单尺寸" />
      </c-form-item>
      <c-form-item label="编辑模式">
        <c-radio-group v-model="editMode" :options="editModeOptions" aria-label="编辑模式" />
      </c-form-item>
      <c-form-item label="分组风格">
        <c-radio-group v-model="variant" :options="variantOptions" aria-label="分组风格" />
      </c-form-item>
      <c-form-item label="展示选项">
        <c-space wrap>
          <c-checkbox v-model="itemDivider">字段分割线</c-checkbox>
          <c-checkbox v-model="showDetails">显示处置要点</c-checkbox>
          <c-checkbox v-model="showMarker">显示标题标记</c-checkbox>
        </c-space>
      </c-form-item>
    </c-form>
    <p>切换风格会保留已填内容。描边分区使用外框表示分组范围。</p>

    <c-form
      :size="size"
      :item-divider="itemDivider"
      :model="model"
      layout="horizontal"
      label-col-flex="7rem"
      :edit-mode="editMode"
    >
      <c-form-item field="event" :rules="[{ required: true, message: '请选择事件类型' }]" label="事件类型" required>
        <c-select clearable v-model="model.event" :options="eventOptions" />
      </c-form-item>
      <c-form-item field="level" :rules="[{ required: true, message: '请选择事件级别' }]" label="事件级别" required>
        <c-select v-model="model.level" :options="levelOptions" />
      </c-form-item>
      <c-form-item field="tags" label="标签">
        <c-select v-model="model.tags" multiple :options="tagsOptions" />
      </c-form-item>
      <c-form-item field="remote" label="远程处置SOP">
        <c-select v-model="model.remote" multiple :options="remoteOptions" />
      </c-form-item>

      <c-section title="现场处置" :variant="variant" :show-marker="showMarker">
        <c-form-item field="onsite" label="现场处置SOP">
          <c-select v-model="model.onsite" multiple :options="onsiteOptions" />
        </c-form-item>
        <c-form-item field="safety" required :rules="[{ required: true, message: '请填写安全须知' }]" label="安全须知">
          <c-textarea v-model="model.safety" :max-length="200" show-word-limit />
        </c-form-item>
        <c-form-item v-if="showDetails" field="points" label="处置要点">
          <c-textarea v-model="model.points" :max-length="200" show-word-limit />
        </c-form-item>
      </c-section>
      <c-divider v-if="variant !== 'outline'" />

      <c-form-item field="skill" label="技能等级">
        <c-select v-model="model.skill" :options="skillOptions" />
      </c-form-item>
      <c-form-item field="certificates" label="作业证">
        <c-select v-model="model.certificates" multiple :options="certificateOptions" />
      </c-form-item>
      <c-button html-type="submit" status="primary">提交</c-button>
    </c-form>
  </div>
</template>
