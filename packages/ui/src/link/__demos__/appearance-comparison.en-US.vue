<script setup lang="ts">
import { proxyRefs as demoProxyRefs } from 'vue'

const scene1 = demoProxyRefs(
  (() => {
    const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
    return { sizes }
  })(),
)
</script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case demo-comparison-case--1" data-comparison-scene="size">
      <h4>size</h4>
      <c-space direction="column" size="md">
        <c-space v-for="size in scene1.sizes" :key="size" wrap size="md" align="center">
          <c-link :size="size" status="primary">{{ size }} Link</c-link>
          <c-link :size="size" status="primary" icon>{{ size }} Icon</c-link>
          <c-link :size="size" loading>{{ size }} Loading</c-link>
        </c-space>
      </c-space>
    </section>

    <section class="demo-comparison-case demo-comparison-case--2" data-comparison-scene="link-status">
      <h4>link status</h4>
      <c-space wrap size="sm">
        <c-link status="default">Default link</c-link>
        <c-link status="primary">Primary link</c-link>
        <c-link status="secondary">Secondary link</c-link>
        <c-link status="tertiary">Tertiary link</c-link>
        <c-link status="info">Info link</c-link>
        <c-link status="success">Success link</c-link>
        <c-link status="warning">Warning link</c-link>
        <c-link status="danger">Danger link</c-link>
      </c-space>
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
