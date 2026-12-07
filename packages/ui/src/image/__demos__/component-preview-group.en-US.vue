<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const current = ref(2)
const images = ['/cat.jpg', '/cat2.jpg']
</script>

<template>
  <c-space direction="column" :size="16">
    <p>Defaults to body Open full screen. Cached images appear immediately when switching.</p>
    <c-button status="primary" size="sm" @click="open = true">Open preview group</c-button>
    <c-image-preview-group v-model:open="open" v-model="current" :images="images" :loop="false" />
  </c-space>
</template>
