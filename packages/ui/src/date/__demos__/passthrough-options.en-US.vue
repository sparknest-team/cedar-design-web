<script setup lang="ts">
import { ref } from 'vue'
import type { DatePopupOptions } from '@cedar-design/ui-vue'

const open = ref(false)
const popupOptions: DatePopupOptions = {
  placement: 'top-start',
  popupTranslate: [0, -8],
  popupContainer: false,
}
</script>
<template>
  <c-space direction="column" fill>
    <c-button @click="open = !open">{{ open ? 'Close panel' : 'Open panel' }}</c-button>
    <c-date edit-mode="direct" v-model:open="open" :popup-props="popupOptions" aria-label="Popup placement" />
    <p role="status">Open: {{ open }}. The popup opens above the field with an offset.</p>
  </c-space>
</template>
