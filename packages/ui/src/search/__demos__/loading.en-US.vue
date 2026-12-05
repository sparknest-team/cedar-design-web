<template>
  <c-space direction="column">
    <c-search :style="inputStyle" placeholder="Loading" loading />
    <c-search :style="inputStyle" placeholder="Button loading" search-button loading />
    <c-search :style="inputStyle" default-value="Read-only content" readonly />
  </c-space>
</template>

<script lang="ts" setup>
const inputStyle = { width: '360px' }
</script>
