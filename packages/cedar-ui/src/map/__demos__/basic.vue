<template>
  <div>
    <c-map-select
      v-model="value"
      show-name
      show-locate-me-button
      show-edit-address-button
      clearable
      :vendor="vendor"
      :map-key="mapKey || undefined"
      :security-js-code="vendor === 'amap' ? legacySecurityJsCode : undefined"
      :geocoder="{ handler: geocoderHandler }"
      :search="{ mode: 'vendor' }"
      :mapStyle="{ height: '300px' }"
      @change="changeHandler" />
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

    onMounted(() => {
      vendor.value = (localStorage.getItem('mapVendor') as any) || 'amap'
      mapKey.value = localStorage.getItem('mapKey') || ''
    })

    setTimeout(() => {
      value.value = { longitude: 112.99787, latitude: 39.11408 }
    }, 3000)

    function changeHandler(changeValue: any, innerValue: any) {
      console.log('change:', changeValue, 'inner:', innerValue)
    }

    return { vendor, mapKey, legacySecurityJsCode, geocoderHandler, value, changeHandler }
  },
})
</script>
