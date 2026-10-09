<template>
  <div>
    <p>图层子组件组合：Marker / Polyline / Polygon / InfoWindow。</p>
    <div class="overlay-map">
      <c-map
        v-model="center"
        :vendor="vendor"
        :map-key="mapKey || undefined"
        :security-js-code="vendor === 'amap' ? legacySecurityJsCode : undefined"
        :geocoder-handler="geocoderHandler"
        style="height: 400px">
        <c-map-marker :lng-lat="[116.397, 39.915]" label="起点" @click="markerClick" />
        <c-map-marker :lng-lat="[116.42, 39.93]" label="终点" />
        <c-map-polyline
          :path="[[116.397, 39.915], [116.41, 39.925], [116.42, 39.93]]"
          :line-style="{ color: '#165DFF', weight: 4 }" />
        <c-map-polygon
          :path="polygonPath"
          stroke-color="#00B42A"
          fill-color="#00B42A"
          :fill-opacity="0.15" />
        <c-map-info-window v-model:open="infoOpen" :lng-lat="[116.397, 39.915]">
          <div style="padding: 8px">
            <strong>起点标记</strong>
            <p>这是 InfoWindow 的自定义内容</p>
          </div>
        </c-map-info-window>
      </c-map>
    </div>
    <div class="overlay-controls">
      <c-switch v-model="infoOpen" size="small">InfoWindow</c-switch>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from 'vue'
import { useDemoMapConfig, createAmapGeocoderHandler } from './common'

export default defineComponent({
  setup() {
    const { vendor, mapKey, legacySecurityJsCode } = useDemoMapConfig()
    const geocoderHandler = createAmapGeocoderHandler()
    const center = ref<any>({})
    const infoOpen = ref(false)
    const polygonPath = ref([
      [116.38, 39.905] as [number, number],
      [116.44, 39.905] as [number, number],
      [116.44, 39.945] as [number, number],
      [116.38, 39.945] as [number, number],
    ])

    const markerClick = () => {
      infoOpen.value = !infoOpen.value
    }

    onMounted(() => {
      vendor.value = (localStorage.getItem('mapVendor') as any) || 'amap'
      mapKey.value = localStorage.getItem('mapKey') || ''
      setTimeout(() => {
        center.value = { longitude: 116.407, latitude: 39.915 }
      }, 2000)
    })

    return { vendor, mapKey, legacySecurityJsCode, geocoderHandler, center, infoOpen, polygonPath, markerClick }
  },
})
</script>
<style scoped>
.overlay-map { border-radius: 8px; overflow: hidden; }
.overlay-controls { margin-top: 12px; display: flex; gap: 16px; align-items: center; }
</style>
