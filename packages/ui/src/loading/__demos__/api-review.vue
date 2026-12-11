<script setup>
import { markRaw } from 'vue'
import DemoApiReviewSuite from '../../../docs/site/components/ApiReviewSuite.vue'
import Case1 from './api-review-c-loading-1.vue'
import Case0 from './api-review-main.vue'

const cases = [
  { name: 'main', label: 'c-loading · 组合属性', component: markRaw(Case0) },
  { name: 'c-loading-1', label: 'c-loading · size', component: markRaw(Case1) },
]
</script>
<template><DemoApiReviewSuite :cases="cases" /></template>
