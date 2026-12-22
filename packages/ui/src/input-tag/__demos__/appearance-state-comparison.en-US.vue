<script setup lang="ts">
import { ref } from 'vue'

const size = ref<'xs' | 'sm' | 'md' | 'lg' | 'xl'>('md')
</script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case" data-comparison-scene="size">
      <h4>Input sizes</h4>
      <c-space direction="column" size="lg">
        <c-radio-group
          v-model="size"
          variant="enclosed"
          size="sm"
          aria-label="Input sizes"
          :options="['xs', 'sm', 'md', 'lg', 'xl']"
        />
        <c-input-tag
          :default-value="['One']"
          placeholder="Please enter a tag"
          aria-label="Resizable tag input"
          :size="size"
          clearable
        />
      </c-space>
    </section>

    <section class="demo-comparison-case" data-comparison-scene="status">
      <h4>Input states</h4>
      <c-space direction="column" size="lg">
        <c-input-tag :default-value="['Example']" placeholder="Please enter" aria-label="Disabled state" disabled />
        <c-input-tag :default-value="['Example']" placeholder="Please enter" aria-label="Read-only state" readonly />
        <c-input-tag :default-value="['Example']" placeholder="Please enter" aria-label="Error state" status="danger" />
      </c-space>
    </section>
  </div>
</template>

<style scoped lang="less">
.demo-comparison {
  display: grid;
  gap: 24px;
  min-width: 0;
  max-width: 100%;
}
.demo-comparison-case {
  min-width: 0;
  max-width: 100%;
}
.demo-comparison-case > h4 {
  margin: 0 0 12px;
  font-size: 14px;
}
</style>
