<template>
  <c-table :columns="columns" :data="dataSize" :pagination="false" class="table-line-height-unset" />
</template>
<script lang="ts" setup>
import { h } from 'vue'
import { Message } from '@cedar-design/ui-vue'

const columns = [
  {
    title: 'Class',
    dataIndex: 'class',
    render: (data) => {
      return h(
        'div',
        {
          style: {
            cursor: 'pointer',
          },
          onClick: () => {
            navigator.clipboard
              .writeText(data.record.class)
              .then(() => {
                Message.success('copy success')
              })
              .catch((err) => {
                Message.fail('copy fail')
              })
          },
        },
        data.record.class,
      )
    },
  },
  {
    title: 'Properties/Effective CSS',
    dataIndex: 'properties',
    render: (data) => {
      return [
        h('div', {
          style: 'font-weight: 500;',
          innerHTML: `<div>${data.record.properties.replaceAll('\n', '<br/>')}</div>`, // equivalent to v-html
        }),
        h('div', {
          class: data.record.class,
          style: 'margin-top: 5px;',
          innerHTML: `<div>${data.record.effective?.replaceAll('\n', '<br/>')}</div>`, // equivalent to v-html
        }),
      ]
    },
  },
]

const dataSize = [
  {
    class: 'font-size-body-1',
    properties: 'font-size: var(--c-font-size-body-1);',
    effective: 'font-size: 12px;',
  },
  {
    class: 'font-size-body-2',
    properties: 'font-size: var(--c-font-size-body-2);',
    effective: 'font-size: 14px;',
  },
  {
    class: 'font-size-subtitle-1',
    properties: 'font-size: var(--c-font-size-subtitle-1);',
    effective: 'font-size: 16px;',
  },
  {
    class: 'font-size-subtitle-2',
    properties: 'font-size: var(--c-font-size-subtitle-2);',
    effective: 'font-size: 18px;',
  },
  {
    class: 'font-size-heading-1',
    properties: 'font-size: var(--c-font-size-heading-1);',
    effective: 'font-size: 20px;',
  },
  {
    class: 'font-size-heading-2',
    properties: 'font-size: var(--c-font-size-heading-2);',
    effective: 'font-size: 24px;',
  },
  {
    class: 'font-size-heading-3',
    properties: 'font-size: var(--c-font-size-heading-3);',
    effective: 'font-size: 32px;',
  },
  {
    class: 'font-size-heading-4',
    properties: 'font-size: var(--c-font-size-heading-4);',
    effective: 'font-size: 40px;',
  },
  {
    class: 'font-size-display-1',
    properties: 'font-size: var(--c-font-size-display-1);',
    effective: 'font-size: 48px;',
  },
  {
    class: 'font-size-display-2',
    properties: 'font-size: var(--c-font-size-display-2);',
    effective: 'font-size: 56px;',
  },
]
</script>

<style lang="scss">
.table-line-height-unset .c-table-td {
  line-height: unset;
}
</style>
