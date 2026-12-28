<template>
  <c-space align="flex-end" :size="24" wrap>
    <c-space direction="column" align="center" :size="8">
      <c-avatar lazy image-url="/cat.jpg" loading="/cat2.jpg" alt="Lazy loading and placeholders" :size="48" />
      <span class="label">lazy + loading</span>
    </c-space>
    <c-space direction="column" align="center" :size="8">
      <c-avatar
        image-url="data:image/png;base64,AA=="
        error="/cat.jpg"
        alt="Show a placeholder when the image fails to load"
        :size="48"
      />
      <span class="label">error image</span>
    </c-space>
    <c-space direction="column" align="center" :size="8">
      <c-avatar image-url="data:image/png;base64,AA==" alt="Error slot" :size="48">
        <template #error>NA</template>
      </c-avatar>
      <span class="label">error Slot</span>
    </c-space>
  </c-space>
</template>

<style scoped>
.label {
  color: var(--c-sys-color-content-tertiary);
  font-size: var(--c-font-size-sm);
}
</style>
