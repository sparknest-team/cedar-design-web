<template>
  <c-space wrap>
    <c-menu trigger="click">
      <c-button>Click trigger</c-button>
      <template #content>
        <c-menu-option label="Option 1" />
        <c-menu-option label="Option 2" />
      </template>
    </c-menu>
    <c-menu trigger="hover">
      <c-button>Hover trigger</c-button>
      <template #content>
        <c-menu-option label="Option 1" />
        <c-menu-option label="Option 2" />
      </template>
    </c-menu>
  </c-space>
</template>
