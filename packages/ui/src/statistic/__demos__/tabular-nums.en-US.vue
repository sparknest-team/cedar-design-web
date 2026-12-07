<template>
  <c-space size="xl" wrap>
    <c-statistic
      title="Proportional digits (the marker moves)"
      :value="count"
      suffix="|"
      :value-style="{ fontVariantNumeric: 'proportional-nums' }"
    />
    <c-statistic title="Tabular digits (the marker stays still)" :value="count" suffix="|" tabular-nums />
  </c-space>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const values = [1111, 8888, 1010, 9090]
const index = ref(0)
const count = ref(values[0])
let timer = 0

onMounted(() => {
  timer = window.setInterval(() => {
    index.value = (index.value + 1) % values.length
    count.value = values[index.value]
  }, 800)
})

onBeforeUnmount(() => {
  window.clearInterval(timer)
})
</script>
