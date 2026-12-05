<script setup>
const rows = Array.from({ length: 20 }, (_, index) => ({ id: index, name: 'Row ' + (index + 1) }))
</script>
<template>
  <c-space direction="column" style="width: 100%">
    <c-list :data="rows" :max-height="180" :scrollbar="false">
      <template #header>Native scrollbar</template>
      <template #item="{ item }"
        ><c-list-item>{{ item.name }}</c-list-item></template
      >
    </c-list>
    <c-list :data="rows" max-height="12rem" :scrollbar="{ type: 'track' }" size="sm" :split="false">
      <template #header>Custom scrollbar without separators</template>
      <template #item="{ item }"
        ><c-list-item>{{ item.name }}</c-list-item></template
      >
    </c-list>
  </c-space>
</template>
