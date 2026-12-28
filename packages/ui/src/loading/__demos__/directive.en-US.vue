<template>
  <c-space direction="column">
    <h4>Basic usage</h4>
    <c-switch v-model="simpleLoading" />
    <c-card
      v-c-loading="simpleLoading"
      title="Introduction"
      description="v-c-loading renders in the current container Loading mask without changing the content structure."
    />

    <h4>Advanced configuration</h4>
    <c-switch v-model="configuredLoading" />
    <c-card
      v-c-loading="{
        loading: configuredLoading,
        tip: 'Loading...',
        color: 'var(--c-sys-color-action-primary)',
        background: 'color-mix(in srgb, var(--c-sys-color-surface-page) 72%, transparent)',
      }"
      title="Introduction"
      description="v-c-loading renders in the current container Loading mask without changing the content structure."
    />
  </c-space>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const simpleLoading = ref(false)
const configuredLoading = ref(false)
</script>
