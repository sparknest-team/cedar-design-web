<template>
  <c-layout>
    <c-layout-header class="layout-header">Header</c-layout-header>
    <c-layout>
      <c-layout-sider class="layout-sider" :resize-directions="['right']"> Sider </c-layout-sider>
      <c-layout-content class="layout-content">Content</c-layout-content>
    </c-layout>
    <c-layout-footer class="layout-footer">Footer</c-layout-footer>
  </c-layout>
</template>

<style scoped lang="less">
.layout-header {
  height: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--c-color-primary-light-3);
  color: var(--c-sys-color-content-primary);
}

.layout-content {
  height: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--c-color-primary-light-4);
  color: var(--c-sys-color-content-primary);
}

.layout-sider {
  min-height: 100px;
  background-color: var(--c-sys-color-action-primary);

  :deep(.c-layout-sider-children) {
    display: flex;
    justify-content: center;
    align-items: center;
    color: var(--c-sys-color-content-primary);
  }
}

.layout-footer {
  height: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--c-sys-color-action-primary);
  color: var(--c-sys-color-content-primary);
}
</style>
