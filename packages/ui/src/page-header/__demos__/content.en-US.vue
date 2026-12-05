<template>
  <c-card variant="outline" size="md">
    <c-page-header show-back title="Design system" subtitle="Project overview" @back="onBack">
      <template #header>
        <c-breadcrumb>
          <c-breadcrumb-item>Workspace</c-breadcrumb-item>
          <c-breadcrumb-item>Project</c-breadcrumb-item>
        </c-breadcrumb>
      </template>
      <template #avatar><c-avatar shape="square" :size="40">D</c-avatar></template>
      <template #extra>
        <c-space size="sm" wrap>
          <c-button @click="onFollow">Follow</c-button>
          <c-button status="primary" @click="onCreate">Create task</c-button>
        </c-space>
      </template>
      <c-row :gutter="[24, 24]" align="center" justify="space-between">
        <c-col :xs="24" :lg="14">
          <c-space direction="column" size="lg">
            <span>Shared design guidelines and component resources for the team.</span>
            <c-descriptions :column="2" size="sm">
              <c-descriptions-item label="Owner">Alex</c-descriptions-item>
              <c-descriptions-item label="Team">Design platform</c-descriptions-item>
            </c-descriptions>
          </c-space>
        </c-col>
        <c-col :xs="24" :lg="8">
          <c-grid :cols="3" :col-gap="24">
            <c-grid-item><c-statistic title="Component" :value="48" tabular-nums /></c-grid-item>
            <c-grid-item><c-statistic title="Active" :value="12" tabular-nums /></c-grid-item>
            <c-grid-item><c-statistic title="Member" :value="8" tabular-nums /></c-grid-item>
          </c-grid>
        </c-col>
      </c-row>
      <template #footer>
        <c-divider :spacing="[0, 16]" />
        <c-space justify="space-between" size="sm" wrap>
          <small>Project ID DS-001</small>
          <small>Updated today</small>
        </c-space>
      </template>
    </c-page-header>
  </c-card>
</template>

<script setup lang="ts">
import { Message } from '@cedar-design/ui-vue'

const onBack = () => Message.info('Go back')
const onFollow = () => Message.success('Followed projects')
const onCreate = () => Message.info('Create a task')
</script>
