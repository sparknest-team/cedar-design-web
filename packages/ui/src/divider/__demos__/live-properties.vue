<script setup>
import { ref } from 'vue'

const vertical = ref(false)
const text = ref(false)
const invisible = ref(false)
const hairline = ref(false)
</script>

<template>
  <section class="divider-live-demo">
    <div class="controls">
      <c-checkbox v-model="vertical">竖直分割线</c-checkbox>
      <c-checkbox v-model="text">显示文字</c-checkbox>
      <c-checkbox v-model="invisible">透明</c-checkbox>
      <c-checkbox v-model="hairline">细线</c-checkbox>
    </div>
    <p role="status">方向： {{ vertical ? 'vertical' : 'horizontal' }}，透明度： {{ invisible ? 0 : 1 }}</p>
    <div class="preview" :class="{ vertical }">
      <span>之前</span>
      <c-divider
        data-testid="live-divider"
        :orientation="vertical ? 'vertical' : 'horizontal'"
        :opacity="invisible ? 0 : 1"
        :hairline="hairline"
        :thickness="4"
        :inset="[8, 16]"
        :spacing="[12, 20]"
        ><template v-if="text" #default>分区</template></c-divider
      >
      <span>之后</span>
    </div>
  </section>
</template>

<style scoped>
.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.controls label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.preview {
  display: flex;
  flex-direction: column;
  min-height: 160px;
}
.preview.vertical {
  flex-direction: row;
  align-items: center;
}
</style>
