<script setup lang="ts">
import { ref } from 'vue'
import type { MapValue } from '@cedar-design/ui-vue'

const location = ref<MapValue>({
  longitude: 116.397428,
  latitude: 39.90923,
  address: '北京示例位置',
  name: '天安门广场',
  province: '北京市',
  city: '北京市',
})

function reset() {
  location.value = {
    longitude: 116.397428,
    latitude: 39.90923,
    address: '北京示例位置',
    name: '天安门广场',
    province: '北京市',
    city: '北京市',
  }
}
</script>

<template>
  <c-space direction="column">
    <p>未配置地图 SDK 密钥时展示本地选点模式，不请求定位权限或外部网络。点击按钮切换受控位置模型。</p>
    <c-space wrap>
      <c-button
        @click="
          location = {
            longitude: 121.473701,
            latitude: 31.230416,
            address: '上海示例位置',
            name: '人民广场',
            province: '上海市',
            city: '上海市',
          }
        "
      >
        使用上海示例位置
      </c-button>
      <c-button @click="reset">重置位置</c-button>
    </c-space>
    <p role="status">当前位置：{{ location.address }}（{{ location.longitude }}, {{ location.latitude }}）</p>
    <c-map v-model="location" show-name style="height: 300px" />
  </c-space>
</template>
