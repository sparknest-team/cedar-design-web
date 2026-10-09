<template>
  <div>
    <p><code>default-value</code> 指定初始中心点：modelValue 未提供经纬度时，地图以配置的中心打开（示例：上海外滩）。</p>
    <c-map-select
      v-model="value"
      :map-type="mapType"
      :map-key="mapKey || undefined"
      :security-js-code="mapType === 'amaps' ? legacySecurityJsCode : undefined"
      :geocoderHandler="geocoderHandler"
      :default-value="defaultValue"
      :mapStyle="{ height: '300px' }"
      clearable />
  </div>
</template>
<script lang="ts">
import { defineComponent, ref } from 'vue'
import { useDemoMapConfig, createAmapGeocoderHandler } from './common'

export default defineComponent({
  setup() {
    const { mapType, mapKey, legacySecurityJsCode } = useDemoMapConfig()
    const geocoderHandler = createAmapGeocoderHandler()
    // 空模型 + 默认中心：打开弹窗时落在外滩而非内置默认的北京
    const value = ref<any>({})
    const defaultValue = ref({
      longitude: 121.490317,
      latitude: 31.23305,
    })
    return { mapType, mapKey, legacySecurityJsCode, geocoderHandler, value, defaultValue }
  },
})
</script>
