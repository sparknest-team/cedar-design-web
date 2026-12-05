<template>
  <div class="ellipsis-demo">
    <c-ellipsis
      style="width: 240px; max-width: 100%"
      :tooltip="{
        status: 'primary',
        trigger: ['hover', 'focus', 'click'],
        content: 'Additional hint shown once, separately from the body.',
      }"
    >
      This longer description shows how text wraps within a narrow container. Click or use the keyboard to expand and
      collapse it. Resize the container to see the text reflow.
    </c-ellipsis>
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
