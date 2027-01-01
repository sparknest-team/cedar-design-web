<script setup lang="ts">
import { ref } from 'vue'
import type { MapValue } from '@cedar-design/ui-vue'

const location = ref<MapValue>({
  longitude: 116.397428,
  latitude: 39.90923,
  address: '地图审查位置',
  name: '中心广场',
})
</script>
<template>
  <p>未配置地图 SDK 密钥时展示本地选点模式；此案例用于审查组件属性与编辑外壳。</p>
  <c-map v-model="location" vendor="amap" style="height: 320px" />
</template>
