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
    properties: 'var(--c-color-bg-white)',
    description: 'White top-level background',
    class: 'c-bg-0',
  },
  {
    properties: 'var(--c-color-bg-1)',
    description: 'Normal/General',
    class: 'c-bg-1',
  },
  {
    properties: 'var(--c-color-bg-2)',
    description: 'Weight/Special case',
    class: 'c-bg-2',
  },
])
</script>
<style lang="scss" scoped></style>
