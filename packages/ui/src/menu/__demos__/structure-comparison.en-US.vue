<script setup lang="ts">
import { proxyRefs as demoProxyRefs, h } from 'vue'

const scene1 = demoProxyRefs(
  (() => {
    const options = [
      {
        type: 'group',
        label: 'File actions',
        children: [
          { label: 'Create', value: 'new' },
          { label: 'Open', value: 'open' },
        ],
      },
      {
        type: 'group',
        label: 'Edit actions',
        children: [
          { label: 'Copy', value: 'copy' },
          { label: 'Paste', value: 'paste' },
        ],
      },
    ]
    return { options }
  })(),
)

const scene2 = demoProxyRefs(
  (() => {
    const options = [
      { label: 'Home', value: 'home' },
      {
        label: 'Product',
        children: [
          { label: 'Product overview', value: 'overview' },
          {
            label: 'Solutions',
            children: [
              { label: 'Enterprise', value: 'enterprise' },
              { label: 'Team plan', value: 'team' },
            ],
          },
        ],
      },
      { label: 'About us', value: 'about' },
    ]
    return { options }
  })(),
)

const scene3 = demoProxyRefs(
  (() => {
    const icon = (text: string) => h('span', { 'aria-hidden': 'true' }, text)

    const options = [
      { label: 'Edit', value: 'edit', icon: icon('✎'), extra: '⌘ E' },
      {
        label: ({ active }: { active: boolean }) => h('strong', active ? 'Selected Copy' : 'Copy'),
        value: 'copy',
        icon: icon('⧉'),
        extra: '⌘ C',
      },
      {
        label: 'Remove',
        value: 'delete',
        icon: icon('⌫'),
        extra: '⌫',
        disabled: true,
      },
    ]
    return { icon, options }
  })(),
)
</script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case demo-comparison-case--1" data-comparison-scene="group">
      <h4>group</h4>
      <c-menu :options="scene1.options">
        <c-button>group</c-button>
      </c-menu>
    </section>

    <section class="demo-comparison-case demo-comparison-case--2" data-comparison-scene="submenu">
      <h4>submenu</h4>
      <c-menu :options="scene2.options">
        <c-button>submenu</c-button>
      </c-menu>
    </section>

    <section class="demo-comparison-case demo-comparison-case--3" data-comparison-scene="option-content">
      <h4>option content</h4>
      <c-menu :options="scene3.options">
        <c-button>option content</c-button>
      </c-menu>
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
