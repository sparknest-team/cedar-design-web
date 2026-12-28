<script setup lang="ts">
import { ref } from 'vue'

const wrap = ref(true)
const div = ref(false)
</script>
<template>
  <div class="row-demo">
    <div class="controls">
      <c-switch v-model="wrap" aria-label="Wrap" />Wrap<c-switch v-model="div" aria-label="Plain div" />Plain div
    </div>
    <div style="overflow: auto; padding: 8px">
      <c-row :wrap="wrap" :div="div"
        ><c-col v-for="i in 3" :key="i" :span="12"
          ><div class="cell">{{ i }}</div></c-col
        ></c-row
      >
    </div>
  </div>
</template>

<style scoped>
.row-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
.cell {
  box-sizing: border-box;
  padding: 12px;
  min-width: 0;
  border-radius: 4px;
  background: var(--c-sys-color-action-primary);
  color: var(--c-color-white);
  text-align: center;
  overflow-wrap: anywhere;
}
.soft {
  opacity: 0.7;
}
</style>
