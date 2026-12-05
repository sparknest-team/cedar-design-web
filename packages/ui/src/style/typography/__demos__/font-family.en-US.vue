<template>
  <c-table :columns="columns" :data="dataFamily" :pagination="false" />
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

const dataFamily = [
  {
    class: 'font-regular',
    properties: 'font-family: var(--c-font-regular);',
    effective: 'font-family: Auto;',
  },
  {
    class: 'font-number',
    properties: 'font-family: var(--c-font-number-bold);',
    effective: 'font-family: Barlow-Bold;',
  },
  {
    class: 'font-number-regular',
    properties: 'font-family: var(--c-font-number-regular);',
    effective: 'font-family: Barlow-Regular;',
  },
  {
    class: 'font-number-bold',
    properties: 'font-family: var(--c-font-number-bold);',
    effective: 'font-family: Barlow-Bold;',
  },
]
</script>

<style lang="scss">
.table-line-height-unset .c-table-td {
  line-height: unset;
}
</style>
