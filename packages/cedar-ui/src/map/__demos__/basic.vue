<template>
  <div>
    <c-map-select
      v-model:modelValue="value"
      show-name
      :map-type="mapType"
      show-locate-me-button
      show-edit-address-button
      clearable
      :map-key="mapKey || undefined"
      :security-js-code="mapType === 'amaps' ? legacySecurityJsCode : undefined"
      :geocoderHandler="geocoderHandler"
      :mapStyle="{
        height: '300px',
      }"
      :valueKeyAlias="valueMap"
      :valueKeyScope="valueList"
      @change="changeHandler" />
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from 'vue'

export default defineComponent({
  setup() {
    const token = ref<string>('')
    const mapType = ref<'amaps' | 'google' | 'qqmaps'>('amaps')
    const mapKey = ref<string>('')
    // 与组件内置历史 key 配套的高德安全密钥（atob 为浏览器原生 API，避免未导入的 base64ToString 抛错）
    const legacySecurityJsCode = atob('NDA1NTg5NTM3MTViZjA5ZDQ5ZGM2NTc2OWM0YjZjZTQ=')
    // 逆地理走高德 JSAPI 自带 Geocoder 插件：无需后端/Web服务key，与地图同把 JSAPI key
    let amapGeocoder: any
    const geocoderHandler = async (lng: number, lat: number) => {
      if (!lng || !lat) {
        return {}
      }
      const AMap = (window as any).AMap
      return new Promise((resolve) => {
        if (!AMap?.Geocoder) {
          // SDK 未就绪（或非高德类型）时退化为坐标展示
          resolve({ address: `${lat},${lng}`, name: `${lat},${lng}`, latitude: lat, longitude: lng })
          return
        }
        if (!amapGeocoder) amapGeocoder = new AMap.Geocoder({ radius: 1000 })
        amapGeocoder.getAddress(new AMap.LngLat(lng, lat), (status: string, result: any) => {
          if (status === 'complete' && result?.info === 'OK') {
            const rc = result.regeocode
            const ac = rc.addressComponent || {}
            const adcode = ac.adcode || ''
            // 直辖市/县级市 city 可能为空，按 adcode 前缀回退
            const city =
              ac.city === ''
                ? ['11', '12', '31', '50'].includes(String(adcode).substring(0, 2))
                  ? ac.province
                  : ac.district
                : ac.city
            resolve({
              address: rc.formattedAddress,
              name: rc.pois?.[0]?.name || rc.formattedAddress,
              country: '中国',
              countryCode: 'CN',
              province: ac.province,
              city,
              adcode,
              latitude: lat, // 返回传入的原始经纬度，避免坐标转换带来的偏差
              longitude: lng,
            })
          } else {
            resolve({ address: `${lat},${lng}`, name: `${lat},${lng}`, latitude: lat, longitude: lng })
          }
        })
      })
    }

    function changeHandler(changeValue: any, innerValue: any) {
    }

    function init() {
      token.value = localStorage.getItem('token') || ''
      mapType.value = (localStorage.getItem('mapType') as any) || 'amaps'
      // 「特殊说明」demo 中配置的自定义 key / 安全码
      mapKey.value = localStorage.getItem('mapKey') || ''
    }

    onMounted(() => {
      init()
    })

    const value = ref()

    const valueList = ref(['address', 'name', 'longitude', 'latitude'])
    const valueMap = ref({
      longitude: 'lng',
      latitude: 'lat',
      address: 'address',
      name: 'aliname',
      adcode: 'adcode',
      countryCode: 'countryCode',
      city: 'city',
    })
    setTimeout(() => {
      value.value = { lat: 39.11408, lng: 112.99787 } as any
    }, 3000)

    return { mapType, token, mapKey, legacySecurityJsCode, value, changeHandler, geocoderHandler, valueList, valueMap }
  },
})
</script>
