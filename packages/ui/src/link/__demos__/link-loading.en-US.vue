<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

const loading = ref(false)
const ready = ref(false)
const href = 'data:text/plain;charset=utf-8,' + encodeURIComponent('Sample report ready.')
let timer: ReturnType<typeof setTimeout> | undefined

function prepareDownload(event: MouseEvent) {
  if (ready.value) {
    return
  }
  event.preventDefault()
  loading.value = true
  // Simulate preparation. Activate the link again when ready to download through the browser.
  timer = setTimeout(() => {
    ready.value = true
    loading.value = false
    timer = undefined
  }, 1000)
}
onBeforeUnmount(() => clearTimeout(timer))
</script>
<template>
  <c-space size="sm">
    <c-link :href="href" download="report.txt" loading>Loading</c-link>
    <c-link :href="href" download="report.txt" :loading="loading" @click="prepareDownload">
      {{ loading ? 'Preparing' : ready ? 'Download sample report' : 'Prepare report download' }}
    </c-link>
  </c-space>
  <p>
    First click or press Enter Prepare the report, then activate the link again to download a text file.loading
    Controlled by the application.
  </p>
</template>
