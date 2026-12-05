<script setup lang="ts">
import { ref } from 'vue'

const value = ref(12)
const formatter = (text: string) => text.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
const parser = (text: string) => text.replace(/,/g, '')
</script>
<template>
  <c-input-number v-model="value" :formatter="formatter" :parser="parser" clearable mode="button">
    <template #prepend>Budget</template>
    <template #prefix>¥</template>
    <template #suffix>CNY</template>
    <template #append>Tax included</template>
    <template #plus>＋</template>
    <template #minus>－</template>
    <template #clear-icon="{ clear }"
      ><c-button html-type="button" aria-label="Clear amount" @click="clear">×</c-button></template
    >
  </c-input-number>
</template>
