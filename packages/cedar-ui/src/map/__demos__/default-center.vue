<template>
  <div>
    <p><code>default-value</code> 指定初始中心点（上海外滩）：</p>
    <c-map-select
      v-model="value"
      :vendor="vendor"
      :map-key="mapKey || undefined"
      :security-js-code="vendor === 'amap' ? legacySecurityJsCode : undefined"
      :geocoder="{ handler: geocoderHandler }"
      :default-value="defaultValue"
      :mapStyle="{ height: '300px' }"
      clearable />
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from 'vue'
import { useDemoMapConfig, createAmapGeocoderHandler } from './common'

export default defineComponent({
  setup() {
    const { vendor, mapKey, legacySecurityJsCode } = useDemoMapConfig()
    const geocoderHandler = createAmapGeocoderHandler()
    const value = ref<any>({})
    const defaultValue = ref({ longitude: 121.490317, latitude: 31.23305 })

    onMounted(() => {
      vendor.value = (localStorage.getItem('mapVendor') as any) || 'amap'
      mapKey.value = localStorage.getItem('mapKey') || ''
    })

    return { vendor, mapKey, legacySecurityJsCode, geocoderHandler, value, defaultValue }
  },
})
</script>
