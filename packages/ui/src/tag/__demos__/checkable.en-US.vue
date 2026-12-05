<template>
  <c-space wrap>
    <c-tag checkable>Awesome</c-tag>
    <c-tag checkable status="primary" :default-value="false">Click to select</c-tag>
    <c-tag checkable status="warning" variant="outline">Outline state</c-tag>
    <c-tag checkable status="success" loading>Loading</c-tag>
    <c-tag checkable color="red" :default-value="true">Toutiao</c-tag>
    <c-tag checkable color="brand" :default-value="true">Lark</c-tag>
  </c-space>
</template>

<script lang="ts" setup></script>
