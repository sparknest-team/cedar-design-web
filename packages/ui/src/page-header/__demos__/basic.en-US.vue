<template>
  <c-card variant="outline" size="md">
    <c-page-header show-back back-button-aria-label="Back to projects" subtitle="Project overview" @back="onBack">
      <template #title><h2 style="margin: 0; font: inherit">Design system</h2></template>
      <template #extra>
        <c-space size="sm" wrap>
          <c-button @click="onFollow">Follow</c-button>
          <c-button status="primary" @click="onCreate">Create task</c-button>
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
