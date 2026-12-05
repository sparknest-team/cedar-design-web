<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import type { SectionVariant } from '@cedar-design/ui-vue/section'

const copy = {
  text: {
    event: 'Event type',
    level: 'Event level',
    tags: 'Tags',
    remote: 'Remote SOP',
    section: 'Onsite handling',
    onsite: 'Onsite SOP',
    safety: 'Safety notice',
    points: 'Key points',
    skill: 'Skill level',
    certificates: 'Certificates',
    review: 'Review',
    abnormal: 'Multiple anomalies',
  },
  variants: {
    'heading-line': 'Heading line',
    plain: 'Title only',
    outline: 'Outlined section',
  },
  lowVoltage: 'Low voltage',
  entryPermit: 'Entry permit',
  workAtHeight: 'Work at height',
  highVoltage: 'High voltage',
  levelThree: 'Level 3',
}

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const sizeOptions = sizes.map((value) => ({ value, label: value.toUpperCase() }))
const size = ref<(typeof sizes)[number]>('md')
const editModeOptions = [
  { value: 'direct' as const, label: 'Direct' },
  { value: 'click' as const, label: 'Click' },
  { value: 'dblclick' as const, label: 'Double-click' },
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
  { value: 'abnormal', label: 'Multiple anomalies' },
  { value: 'equipment', label: 'Equipment failure' },
  { value: 'network', label: 'Network outage' },
  { value: 'power', label: 'Power outage' },
  { value: 'sensor', label: 'Sensor alert' },
]
const levelOptions = [
  { value: '1', label: 'Level 1' },
  { value: '2', label: 'Level 2' },
  { value: '3', label: 'Level 3' },
  { value: '4', label: 'Level 4' },
  { value: '5', label: 'Level 5' },
]
const tagsOptions = [
  { value: 'review', label: 'Pending review' },
  { value: 'urgent', label: 'Urgent' },
  { value: 'repeat', label: 'Recurring' },
  { value: 'external', label: 'External support' },
  { value: 'followup', label: 'Follow-up needed' },
]
const remoteOptions = [
  { value: 'review', label: 'Review alert' },
  { value: 'logs', label: 'Inspect logs' },
  { value: 'metrics', label: 'Check metrics' },
  { value: 'contact', label: 'Contact operator' },
  { value: 'dispatch', label: 'Dispatch work order' },
]
const onsiteOptions = [
  { value: 'review', label: 'Verify onsite' },
  { value: 'inspect', label: 'Inspect equipment' },
  { value: 'isolate', label: 'Isolate fault' },
  { value: 'replace', label: 'Replace part' },
  { value: 'retest', label: 'Test recovery' },
]
const skillOptions = ['L1', 'L2', 'L3', 'L4', 'L5'].map((value) => ({ value, label: value }))
const certificateOptions = computed(() => [
  { value: 'electric', label: copy.lowVoltage },
  { value: 'entry', label: copy.entryPermit },
  { value: 'height', label: copy.workAtHeight },
  { value: 'high', label: copy.highVoltage },
  { value: 'welding', label: 'Welding permit' },
])
</script>

<template>
  <div data-form-section-demo="variants">
    <c-form layout="vertical">
      <c-form-item label="Form size">
        <c-radio-group v-model="size" :options="sizeOptions" aria-label="Form size" />
      </c-form-item>
      <c-form-item label="Edit mode">
        <c-radio-group v-model="editMode" :options="editModeOptions" aria-label="Edit mode" />
      </c-form-item>
      <c-form-item label="Section style">
        <c-radio-group v-model="variant" :options="variantOptions" aria-label="Section style" />
      </c-form-item>
      <c-form-item label="Display options">
        <c-space wrap>
          <c-checkbox v-model="itemDivider">Item dividers</c-checkbox>
          <c-checkbox v-model="showDetails">Show key points</c-checkbox>
          <c-checkbox v-model="showMarker">Title marker</c-checkbox>
        </c-space>
      </c-form-item>
    </c-form>
    <p>Switching styles preserves your entries. An outlined section uses its border to mark the section boundary.</p>

    <c-form
      :size="size"
      :item-divider="itemDivider"
      :model="model"
      layout="horizontal"
      label-col-flex="7rem"
      :edit-mode="editMode"
    >
      <c-form-item
        field="event"
        :rules="[{ required: true, message: 'Select an event type' }]"
        label="Event type"
        required
      >
        <c-select clearable v-model="model.event" :options="eventOptions" />
      </c-form-item>
      <c-form-item
        field="level"
        :rules="[{ required: true, message: 'Select an event level' }]"
        label="Event level"
        required
      >
        <c-select v-model="model.level" :options="levelOptions" />
      </c-form-item>
      <c-form-item field="tags" label="Tags">
        <c-select v-model="model.tags" multiple :options="tagsOptions" />
      </c-form-item>
      <c-form-item field="remote" label="Remote SOP">
        <c-select v-model="model.remote" multiple :options="remoteOptions" />
      </c-form-item>

      <c-section title="Onsite handling" :variant="variant" :show-marker="showMarker">
        <c-form-item field="onsite" label="Onsite SOP">
          <c-select v-model="model.onsite" multiple :options="onsiteOptions" />
        </c-form-item>
        <c-form-item
          field="safety"
          required
          :rules="[{ required: true, message: 'Enter the safety notice' }]"
          label="Safety notice"
        >
          <c-textarea v-model="model.safety" :max-length="200" show-word-limit />
        </c-form-item>
        <c-form-item v-if="showDetails" field="points" label="Key points">
          <c-textarea v-model="model.points" :max-length="200" show-word-limit />
        </c-form-item>
      </c-section>
      <c-divider v-if="variant !== 'outline'" />

      <c-form-item field="skill" label="Skill level">
        <c-select v-model="model.skill" :options="skillOptions" />
      </c-form-item>
      <c-form-item field="certificates" label="Certificates">
        <c-select v-model="model.certificates" multiple :options="certificateOptions" />
      </c-form-item>
      <c-button html-type="submit" status="primary">Submit</c-button>
    </c-form>
  </div>
</template>
