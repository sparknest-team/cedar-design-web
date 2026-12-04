<template>
  <div class="c-range-grouping-summary">
    <button
      v-for="index in [0, 1]"
      :key="index"
      type="button"
      :aria-pressed="activeIndex === index"
      :disabled="disabled?.[index]"
      @click="$emit('activate', index)"
    >
      <span><slot name="label" :index="index" /></span>
      <small><slot name="value" :index="index" /></small>
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{ activeIndex: number; disabled?: boolean[] }>()
defineEmits<{ activate: [index: number] }>()
</script>
