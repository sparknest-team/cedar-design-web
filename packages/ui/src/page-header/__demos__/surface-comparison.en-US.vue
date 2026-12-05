<script setup lang="ts">
import { proxyRefs as demoProxyRefs } from 'vue'
import { Message } from '@cedar-design/ui-vue'

const scene2 = demoProxyRefs(
  (() => {
    const onFollow = () => Message.success('Followed projects')
    return { onFollow }
  })(),
)
</script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case demo-comparison-case--1" data-comparison-scene="breadcrumb">
      <h4>breadcrumb</h4>
      <c-card variant="outline" size="md">
        <c-page-header title="Design system" subtitle="Project overview">
          <template #header>
            <c-breadcrumb>
              <c-breadcrumb-item>Workspace</c-breadcrumb-item>
              <c-breadcrumb-item>Project</c-breadcrumb-item>
              <c-breadcrumb-item>Design system</c-breadcrumb-item>
            </c-breadcrumb>
          </template>
        </c-page-header>
      </c-card>
    </section>

    <section class="demo-comparison-case demo-comparison-case--2" data-comparison-scene="transparent">
      <h4>transparent</h4>
      <c-card variant="tonal" size="md">
        <c-page-header title="Design system" subtitle="Project overview">
          <template #extra><c-button @click="scene2.onFollow">Follow</c-button></template>
          <span>The transparent header blends into the background.</span>
        </c-page-header>
      </c-card>
    </section>
  </div>
</template>

<style scoped lang="less">
.demo-comparison {
  display: grid;
  gap: 24px;
  min-width: 0;
  max-width: 100%;
}
.demo-comparison-case {
  min-width: 0;
  max-width: 100%;
}
.demo-comparison-case > h4 {
  margin: 0 0 12px;
  font-size: 14px;
}
</style>
