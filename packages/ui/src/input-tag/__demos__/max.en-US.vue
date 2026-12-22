<template>
  <c-input-tag
    :default-value="['One', 'Two', 'Three', 'Four']"
    placeholder="Please enter"
    aria-label="Show up to three tags"
    :max-tag-count="3"
    clearable
  />
</template>
