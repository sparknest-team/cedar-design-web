<template>
  <div class="ellipsis-demo">
    <c-ellipsis style="width: 240px; max-width: 100%" :line-clamp="2" expand-trigger="click" :tooltip="false">
      This longer description shows how text wraps within a narrow container. Click or use the keyboard to expand and
      collapse it. Resize the container to see the text reflow.
    </c-ellipsis>
    <p>Space Expand and collapse.</p>
  </div>
</template>

<style scoped>
.ellipsis-demo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
.ellipsis-demo p {
  margin: 0;
}
</style>
