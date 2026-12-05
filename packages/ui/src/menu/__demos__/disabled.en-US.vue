<template>
  <c-space wrap>
    <c-menu disabled>
      <c-button disabled>Disabled menu</c-button>
      <template #content><c-menu-option label="Option 1" /></template>
    </c-menu>
    <c-menu>
      <c-button>Disabled option</c-button>
      <template #content>
        <c-menu-option label="Available options" />
        <c-menu-option label="Disabled item" disabled />
        <c-menu-option label="Another available option" />
      </template>
    </c-menu>
  </c-space>
</template>
