<template>
  <div class="c-range-grouping-summary">
    <button
      v-for="index in [0, 1]"
      :key="index"
      type="button"
      :aria-description="labels[index]"
      :aria-pressed="activeIndex === index"
      :disabled="disabled?.[index]"
      @click="$emit('activate', index)"
    >
      <span><slot name="default" :index="index" /></span>
      <small v-if="$slots.value"><slot name="value" :index="index" /></small>
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{ labels: string[]; activeIndex: number; disabled?: boolean[] }>()
defineEmits<{ activate: [index: number] }>()
</script>
