<template>
  <c-space align="center" :size="16" wrap>
    <c-space direction="column" align="center" :size="8">
      <c-avatar image-url="/cat.jpg" alt="A cat" />
      <span class="label">image-url</span>
    </c-space>
    <c-space direction="column" align="center" :size="8">
      <c-avatar image-url="/cat2.jpg" alt="A cat" :size="48" shape="square" />
      <span class="label">Square image</span>
    </c-space>
    <c-space direction="column" align="center" :size="8">
      <c-avatar :size="48">
        <img src="/cat.jpg" alt="Default slot image" />
      </c-avatar>
      <span class="label">Custom content img</span>
    </c-space>
  </c-space>
</template>

<style scoped>
.label {
  color: var(--c-sys-color-content-tertiary);
  font-size: var(--c-font-size-sm);
}
</style>
