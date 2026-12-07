<script setup>
import { ref } from 'vue'

const list = ref()
const rows = Array.from({ length: 1000 }, (_, id) => ({ id, name: 'Row ' + (id + 1) }))
</script>
<template>
  <c-space direction="column" style="width: 100%">
    <c-space wrap>
      <c-button @click="list.scrollIntoView({ key: 499, align: 'top' })">Row 500 at top</c-button>
      <c-button @click="list.scrollIntoView({ key: 499, align: 'bottom' })">Row 500 at bottom</c-button>
      <c-button @click="list.scrollIntoView({ key: 499, align: 'auto' })">Scroll only if needed</c-button>
    </c-space>
    <c-list ref="list" :data="rows" :virtual-list-props="{ height: 240, itemKey: 'id', estimatedSize: 48, buffer: 10 }">
      <template #item="{ item, index }"
        ><c-list-item
          ><template #prefix>{{ index + 1 }}</template
          >{{ item.name }}</c-list-item
        ></template
      >
    </c-list>
  </c-space>
</template>
