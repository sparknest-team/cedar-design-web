<template>
  <c-menu>
    <c-button>Footer</c-button>
    <template #content>
      <c-menu-option>Option 1</c-menu-option>
      <c-menu-option>Option 2</c-menu-option>
    </template>
    <template #footer>
      <div style="padding: 8px 12px">Custom footer</div>
    </template>
  </c-menu>
</template>
