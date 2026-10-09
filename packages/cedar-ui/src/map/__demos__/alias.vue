<template>
  <div>
    <p>value-key-alias 将 POI 字段映射为业务字段名（lng / lat / poiName / addr），value-key-scope 指定子集：</p>
    <c-map-select
      v-model="value"
      show-name
      :vendor="vendor"
      :map-key="mapKey || undefined"
      :security-js-code="vendor === 'amap' ? legacySecurityJsCode : undefined"
      :geocoder="{ handler: geocoderHandler }"
      :mapStyle="{ height: '320px' }"
      :valueKeyAlias="alias"
      :valueKeyScope="scope"
      clearable />
    <pre class="alias-value">{{ value ? JSON.stringify(value, null, 2) : "（选择地点后显示映射值）" }}</pre>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from 'vue'
import { useDemoMapConfig, createAmapGeocoderHandler } from './common'

export default defineComponent({
  setup() {
    const { vendor, mapKey, legacySecurityJsCode } = useDemoMapConfig()
    const geocoderHandler = createAmapGeocoderHandler()
    const value = ref<any>()
    const alias = ref({ longitude: 'lng', latitude: 'lat', address: 'addr', name: 'poiName' })
    const scope = ref(['longitude', 'latitude', 'address', 'name'])

    onMounted(() => {
      vendor.value = (localStorage.getItem('mapVendor') as any) || 'amap'
      mapKey.value = localStorage.getItem('mapKey') || ''
    })

    return { vendor, mapKey, legacySecurityJsCode, geocoderHandler, value, alias, scope }
  },
})
</script>
<style scoped>
.alias-value { margin-top: 12px; padding: 12px; background: var(--c-color-fill-2, #f2f3f5); border-radius: 4px; font-size: 12px; min-height: 40px; }
</style>
