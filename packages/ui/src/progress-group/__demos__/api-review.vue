<script setup>
import { markRaw } from 'vue'
import DemoApiReviewSuite from '../../../docs/site/components/ApiReviewSuite.vue'
import Case1 from './api-review-c-progress-group-1.vue'
import Case0 from './api-review-main.vue'

const cases = [
  {
    name: 'main',
    label: 'c-progress-group · 组合属性',
    component: markRaw(Case0),
  },
  {
    name: 'c-progress-group-1',
    label: 'c-progress-group · slots',
    component: markRaw(Case1),
  },
]
</script>
<template><DemoApiReviewSuite :cases="cases" /></template>
