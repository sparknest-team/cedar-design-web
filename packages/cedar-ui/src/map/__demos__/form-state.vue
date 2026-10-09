<template>
  <div>
    <p>表单场景：<code>disabled</code> 禁用态、<code>clearable</code> 可清空、<code>map-style</code> 自定义弹窗内地图高度（示例 420px）。</p>
    <div class="form-row">
      <span class="form-label">禁用态：</span>
      <c-map-select
        v-model="disabledValue"
        disabled
        :map-type="mapType"
        :geocoderHandler="geocoderHandler"
        :mapStyle="{ height: '300px' }" />
    </div>
    <div class="form-row">
      <span class="form-label">可清空 + 自定义高度：</span>
      <c-map-select
        v-model="normalValue"
        :map-type="mapType"
        :map-key="mapKey || undefined"
        :security-js-code="mapType === 'amaps' ? legacySecurityJsCode : undefined"
        :geocoderHandler="geocoderHandler"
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
    const { mapType, mapKey, legacySecurityJsCode } = useDemoMapConfig()
    const geocoderHandler = createAmapGeocoderHandler()
    const disabledValue = ref<any>()
    const normalValue = ref<any>()
    onMounted(() => {
      setTimeout(() => {
        disabledValue.value = { longitude: 116.3976, latitude: 39.9089, address: '北京市东城区' }
        normalValue.value = { longitude: 120.15507, latitude: 30.274085, address: '杭州市西湖区' }
      }, 2000)
    })
    return { mapType, mapKey, legacySecurityJsCode, geocoderHandler, disabledValue, normalValue }
  },
})
</script>
<style scoped>
.form-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}
.form-label {
  flex-shrink: 0;
  width: 160px;
  font-size: 13px;
  color: var(--c-color-text-2, #4e5969);
}
</style>
