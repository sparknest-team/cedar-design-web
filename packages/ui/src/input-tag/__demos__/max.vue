<template>
  <c-input-tag
    :default-value="['标签一', '标签二', '标签三', '标签四']"
    placeholder="请输入"
    aria-label="最多展示三个标签"
    :max-tag-count="3"
    clearable
  />
</template>
