<script setup lang="ts">
import { ref } from 'vue'

const active = ref('overview')
const items = [
  { key: 'overview', title: 'Overview' },
  { key: 'details', title: 'Details' },
  { key: 'disabled', title: 'Unavailable', disabled: true },
]
</script>
<template>
  <c-tabs v-model="active" swipeable lazy-load>
    <c-tabs-navs aria-label="Content category">
      <c-tab-nav v-for="item in items" :key="item.key" :name="item.key" :title="item.title" :disabled="item.disabled" />
    </c-tabs-navs>
    <c-tabs-items>
      <c-tab-item v-for="item in items" :key="item.key" :name="item.key">{{ item.title }} Content</c-tab-item>
    </c-tabs-items>
  </c-tabs>
</template>
