<template>
  <c-table :columns="columns" :data="data" :pagination="false" />
</template>

<script lang="ts" setup>
import { h, reactive } from 'vue'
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
    title: 'Css Variable/Variable preview',
    dataIndex: 'effective',
    render: (data) => {
      return h(
        'div',
        {
          style: {
            cursor: 'pointer',
          },
          onClick: () => {
            navigator.clipboard
              .writeText('var(--' + data.record.class + ')')
              .then(() => {
                Message.success('copy success')
              })
              .catch((err) => {
                Message.fail('copy fail')
              })
          },
        },
        [h('div', '--' + data.record.class), h('div', { class: data.record.class }, data.record.properties)],
      )
    },
  },
  {
    title: 'Description',
    dataIndex: 'description',
  },
]

const data = reactive([
  {
    properties: 'var(--c-color-text-1)',
    description: 'Emphasis/Headings and primary text',
    class: 'c-text-1',
  },
  {
    properties: 'var(--c-color-text-2)',
    description: 'Secondary emphasis/Headings and secondary text Icon',
    class: 'c-text-2',
  },
  {
    properties: 'var(--c-color-text-3)',
    description: 'Secondary information and tertiary text',
    class: 'c-text-3',
  },
  {
    properties: 'var(--c-color-text-4)',
    description: 'Disabled appearance / Placeholder',
    class: 'c-text-4',
  },
])
</script>
<style lang="scss" scoped></style>
