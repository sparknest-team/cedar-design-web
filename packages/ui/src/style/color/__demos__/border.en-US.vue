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
    properties: 'var(--c-color-border-1)',
    description: 'Light theme',
    class: 'c-color-border-1',
  },
  {
    properties: 'var(--c-color-border-2)',
    description: 'Normal',
    class: 'c-color-border-2',
  },
  {
    properties: 'var(--c-color-border-3)',
    description: 'Dark/Floating',
    class: 'c-color-border-3',
  },
  {
    properties: 'var(--c-color-border-4)',
    description: 'Weight/Button outline',
    class: 'c-color-border-4',
  },
])
</script>
<style lang="scss" scoped></style>
