<script setup lang="ts">
import { computed, ref } from 'vue'
import type { StepsSize, StepStatus, StepsType } from '@cedar-design/ui-vue'

const current = ref(1)
const stepType = ref<StepsType>('default')
const stepSize = ref<StepsSize>('md')
const currentStatus = ref<StepStatus>('process')

const items = computed(() => [
  {
    title: 'Submit Change Request',
    description: '10:15 · Liam submitted peak-tariff update for East Grid stations',
    detail: 'Base tariff parameters, target station scope and historical baseline snapshot archived.',
  },
  {
    title: 'Automated Policy Check',
    description:
      currentStatus.value === 'error' && current.value === 1
        ? 'Blocked: Overlapping time window detected on 2 stations'
        : '10:16 · Rule engine verified power caps and billing intervals',
    detail: 'Validates kW thresholds, billing precision and contiguous time windows automatically.',
  },
  {
    title: 'Regional Lead Approval',
    description: 'Awaiting regional operations lead sign-off on revenue impact',
    detail: 'Reviewers can approve, reject with comments or add a safety co-signer.',
  },
  {
    title: 'Staged Edge Rollout',
    description: 'Push policy to 42 online station gateways and log audit receipt',
    detail: 'Canary batch of 5 stations verifies telemetry before full regional rollout.',
  },
])

const activeItem = computed(() => items.value[current.value] ?? items.value[0])
</script>

<template>
  <c-space direction="column" block size="md">
    <c-space wrap align="center" size="md">
      <c-radio-group
        v-model="stepType"
        variant="enclosed"
        size="sm"
        :options="[
          { label: 'Numbered (default)', value: 'default' },
          { label: 'Timeline (dot)', value: 'dot' },
        ]"
      />
      <c-radio-group
        v-model="stepSize"
        variant="enclosed"
        size="sm"
        :options="[
          { label: 'Medium (md)', value: 'md' },
          { label: 'Small (sm)', value: 'sm' },
        ]"
      />
      <c-radio-group
        v-model="currentStatus"
        variant="enclosed"
        size="sm"
        :options="[
          { label: 'Process', value: 'process' },
          { label: 'Error', value: 'error' },
          { label: 'Finish', value: 'finish' },
        ]"
      />
    </c-space>

    <c-grid :cols="{ xs: 1, md: 12 }" :col-gap="24" :row-gap="16">
      <c-grid-item :span="{ xs: 1, md: 6 }">
        <c-card>
          <c-steps
            v-model="current"
            orientation="vertical"
            changeable
            :type="stepType"
            :size="stepSize"
            :status="currentStatus"
          >
            <c-step v-for="item in items" :key="item.title" :title="item.title" :description="item.description" />
          </c-steps>
        </c-card>
      </c-grid-item>

      <c-grid-item :span="{ xs: 1, md: 6 }">
        <c-card :title="`Stage ${current + 1} / ${items.length} · ${activeItem.title}`">
          <template #title-action>
            <c-tag :color="currentStatus === 'error' ? 'red' : currentStatus === 'finish' ? 'green' : 'brand'">
              {{ currentStatus }}
            </c-tag>
          </template>
          <c-typography-paragraph>{{ activeItem.detail }}</c-typography-paragraph>
          <template #footer>
            <c-space>
              <c-button variant="outline" :disabled="current <= 0" @click="current -= 1">Previous</c-button>
              <c-button
                status="primary"
                variant="default"
                :disabled="current >= items.length - 1"
                @click="current += 1"
              >
                Next
              </c-button>
            </c-space>
          </template>
        </c-card>
      </c-grid-item>
    </c-grid>
  </c-space>
</template>
