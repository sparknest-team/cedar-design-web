<template>
  <div>
    <p>使用 Google 地图（需要有效的 Google JSAPI key）：</p>
    <c-map-select
      v-model="value"
      :vendor="vendor"
      :map-key="mapKey || undefined"
      :geocoder="{ handler: geocoderHandler }"
      :mapStyle="{ height: '300px' }"
      clearable />
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from 'vue'
import { useDemoMapConfig, createAmapGeocoderHandler } from './common'

export default defineComponent({
  setup() {
    const { vendor, mapKey } = useDemoMapConfig()
    const geocoderHandler = createAmapGeocoderHandler()
    const value = ref<any>()

    onMounted(() => {
      // 此 demo 固定使用 google
      vendor.value = 'google'
      mapKey.value = localStorage.getItem('mapKey') || ''
    })

    setTimeout(() => {
      value.value = { longitude: 151.2195, latitude: -33.8688 }
    }, 3000)

    return { vendor, mapKey, geocoderHandler, value }
  },
})
</script>
