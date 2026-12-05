<template>
  <c-radio-group v-model="size">
    <c-radio value="xs">xs</c-radio>
    <c-radio value="sm">sm</c-radio>
    <c-radio value="md">md</c-radio>
    <c-radio value="lg">lg</c-radio>
    <c-radio value="xl">xl</c-radio>
  </c-radio-group>
  <br />
  <br />
  通过 divider 组件实现分割，并且通过 inset 和 spacing 调整分割线尺寸。
  <br />
  <br />
  <c-space :size="size" wrap>
    <template #split>
      <c-divider orientation="vertical" inset="md" spacing="0" />
    </template>
    <c-button status="primary">项目 1</c-button>
    <c-button status="primary">项目 2</c-button>
    <c-button status="primary">项目 3</c-button>
    <c-button status="primary">项目 4</c-button>
    <c-button status="primary">项目 5</c-button>
    <c-button status="primary">项目 6</c-button>
    <c-button status="primary">项目 7</c-button>
    <c-button status="primary">项目 8</c-button>
    <c-button status="primary">项目 9</c-button>
    <c-button status="primary">项目 10</c-button>
  </c-space>
  <br />
  通过自定义分割内容实现分割。
  <br />
  <br />
  <c-space :size="size" wrap>
    <template #split> <div>/</div> </template>
    <c-button status="primary">项目 1</c-button>
    <c-button status="primary">项目 2</c-button>
    <c-button status="primary">项目 3</c-button>
    <c-button status="primary">项目 4</c-button>
    <c-button status="primary">项目 5</c-button>
    <c-button status="primary">项目 6</c-button>
    <c-button status="primary">项目 7</c-button>
    <c-button status="primary">项目 8</c-button>
    <c-button status="primary">项目 9</c-button>
    <c-button status="primary">项目 10</c-button>
  </c-space>
</template>
<script lang="ts" setup>
import { ref } from 'vue'

const size = ref('md')
</script>
