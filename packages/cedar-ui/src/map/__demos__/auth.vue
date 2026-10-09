<template>
  <div>
    逆地理解析和搜索建议接口都是通过gis接口请求的，需要申请对应API的权限。
    <br />
    也可以通过geocoder对象中的handler自行实现，则不需要申请权限。
    <br />
    切换地图厂商，重新加载页面。
    <br />
    <c-select v-model="vendor" :style="{ width: '240px' }" placeholder="选择厂商" @change="handleVendorChange">
      <c-option value="amap">amap（高德）</c-option>
      <c-option value="qqmap">qqmap（腾讯）</c-option>
      <c-option value="google">google（谷歌）</c-option>
    </c-select>
    <p>可选：填入自己的 JSAPI key（存 localStorage）。</p>
    <Space>
      <c-input v-model="mapKey" style="width: 320px" placeholder="厂商 JSAPI key" />
      <c-button status="primary" @click="setMapKey">更新key</c-button>
    </Space>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue'
const vendor = ref('amap')
const mapKey = ref('')

function handleVendorChange() {
  localStorage.setItem('mapVendor', vendor.value)
  window.location.reload()
}

function setMapKey() {
  localStorage.setItem('mapKey', mapKey.value)
  window.location.reload()
}

onMounted(() => {
  vendor.value = localStorage.getItem('mapVendor') || 'amap'
  mapKey.value = localStorage.getItem('mapKey') || ''
})
</script>
<style scoped></style>
