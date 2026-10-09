<template>
  <div>
    <p>表单场景：disabled / clearable / 自定义高度。</p>
    <div class="form-row">
      <span class="form-label">禁用态：</span>
      <c-map-select v-model="disabledValue" disabled :vendor="vendor" :mapStyle="{ height: '300px' }" />
    </div>
    <div class="form-row">
      <span class="form-label">可清空 + 420px：</span>
      <c-map-select
        v-model="normalValue"
        :vendor="vendor"
        :map-key="mapKey || undefined"
        :security-js-code="vendor === 'amap' ? legacySecurityJsCode : undefined"
        :geocoder="{ handler: geocoderHandler }"
        :mapStyle="{ height: '420px' }"
        clearable />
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
    const disabledValue = ref<any>()
    const normalValue = ref<any>()

    onMounted(() => {
      vendor.value = (localStorage.getItem('mapVendor') as any) || 'amap'
      mapKey.value = localStorage.getItem('mapKey') || ''
      setTimeout(() => {
        disabledValue.value = { longitude: 116.3976, latitude: 39.9089, address: '北京市东城区' }
        normalValue.value = { longitude: 120.15507, latitude: 30.274085, address: '杭州市西湖区' }
      }, 2000)
    })

    return { vendor, mapKey, legacySecurityJsCode, geocoderHandler, disabledValue, normalValue }
  },
})
</script>
<style scoped>
.form-row { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
.form-label { flex-shrink: 0; width: 160px; font-size: 13px; color: var(--c-color-text-2, #4e5969); }
</style>
