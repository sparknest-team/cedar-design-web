<template>
  <div>
    <p>不通过弹窗、直接内联使用 <code>c-map</code>：show-name / show-edit-address-button / show-locate-me-button / show-map-tips 的组合。拖动地图或点击定位按钮后，卡片与表单值联动更新。</p>
    <div class="toggle-row">
      <c-switch v-model="showName" size="small">名称</c-switch>
      <c-switch v-model="showEdit" size="small">编辑地址</c-switch>
      <c-switch v-model="showLocate" size="small">定位按钮</c-switch>
      <c-switch v-model="showTips" size="small">顶部提示</c-switch>
    </div>
    <c-map
      v-model="value"
      :map-type="mapType"
      :map-key="mapKey || undefined"
      :security-js-code="mapType === 'amaps' ? legacySecurityJsCode : undefined"
      :geocoderHandler="geocoderHandler"
      :show-name="showName"
      :show-edit-address-button="showEdit"
      :show-locate-me-button="showLocate"
      :show-map-tips="showTips"
      style="height: 360px" />
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from 'vue'
import { useDemoMapConfig, createAmapGeocoderHandler } from './common'

export default defineComponent({
  setup() {
    const { mapType, mapKey, legacySecurityJsCode } = useDemoMapConfig()
    const geocoderHandler = createAmapGeocoderHandler()
    const value = ref<any>({})
    const showName = ref(true)
    const showEdit = ref(true)
    const showLocate = ref(true)
    const showTips = ref(true)
    onMounted(() => {
      // 模拟外部异步赋初值
      setTimeout(() => {
        value.value = { longitude: 121.473701, latitude: 31.230416 }
      }, 2000)
    })
    return {
      mapType, mapKey, legacySecurityJsCode, geocoderHandler, value,
      showName, showEdit, showLocate, showTips,
    }
  },
})
</script>
<style scoped>
.toggle-row {
  display: flex;
  gap: 16px;
  align-items: center;
  margin-bottom: 12px;
}
</style>
