<template>
  <div>
    <p>value-key-alias 将组件内部的 8 个 POI 字段映射为业务字段名（lng / lat / poiName / addr），value-key-scope 指定参与同步的字段子集：</p>
    <c-map-select
      v-model="value"
      show-name
      :map-type="mapType"
      :map-key="mapKey || undefined"
      :security-js-code="mapType === 'amaps' ? legacySecurityJsCode : undefined"
      :geocoderHandler="geocoderHandler"
      :mapStyle="{ height: '320px' }"
      :valueKeyAlias="alias"
      :valueKeyScope="scope"
      clearable />
    <pre class="alias-value">{{ value ? JSON.stringify(value, null, 2) : "（选择地点后，这里显示映射为业务字段的值：lng / lat / addr / poiName）" }}</pre>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref } from 'vue'
import { useDemoMapConfig, createAmapGeocoderHandler } from './common'

export default defineComponent({
  setup() {
    const { mapType, mapKey, legacySecurityJsCode } = useDemoMapConfig()
    const geocoderHandler = createAmapGeocoderHandler()
    const value = ref<any>()
    // 业务模型只关心四个字段，且字段名是自己的
    const alias = ref({
      longitude: 'lng',
      latitude: 'lat',
      address: 'addr',
      name: 'poiName',
    })
    const scope = ref(['longitude', 'latitude', 'address', 'name'])
    return { mapType, mapKey, legacySecurityJsCode, geocoderHandler, value, alias, scope }
  },
})
</script>
<style scoped>
.alias-value {
  margin-top: 12px;
  padding: 12px;
  background: var(--c-color-fill-2, #f2f3f5);
  border-radius: 4px;
  font-size: 12px;
  min-height: 40px;
}
</style>
