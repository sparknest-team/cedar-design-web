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
    properties: 'var(--c-color-fill-1)',
    description: 'Light/Disabled',
    class: 'c-fill-1',
  },
  {
    properties: 'var(--c-color-fill-2)',
    description: 'General/Floating on white',
    class: 'c-fill-2',
  },
  {
    properties: 'var(--c-color-fill-3)',
    description: 'Dark/Floating on gray',
    class: 'c-fill-3',
  },
  {
    properties: 'var(--c-color-fill-4)',
    description: 'Weight/Special case',
    class: 'c-fill-4',
  },
])
</script>
<style lang="scss" scoped></style>
