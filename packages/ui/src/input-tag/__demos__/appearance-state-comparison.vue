<script setup lang="ts">
import { ref } from 'vue'

const size = ref<'xs' | 'sm' | 'md' | 'lg' | 'xl'>('md')
</script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case" data-comparison-scene="size">
      <h4>输入框尺寸</h4>
      <c-space direction="column" size="lg">
        <c-radio-group
          v-model="size"
          variant="enclosed"
          size="sm"
          aria-label="输入框尺寸"
          :options="['xs', 'sm', 'md', 'lg', 'xl']"
        />
        <c-input-tag
          :default-value="['标签一']"
          placeholder="请输入标签"
          aria-label="可切换尺寸的标签输入"
          :size="size"
          clearable
        />
      </c-space>
    </section>

    <section class="demo-comparison-case" data-comparison-scene="status">
      <h4>输入框状态</h4>
      <c-space direction="column" size="lg">
        <c-input-tag :default-value="['示例']" placeholder="请输入" aria-label="禁用状态" disabled />
        <c-input-tag :default-value="['示例']" placeholder="请输入" aria-label="只读状态" readonly />
        <c-input-tag :default-value="['示例']" placeholder="请输入" aria-label="错误状态" status="danger" />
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
