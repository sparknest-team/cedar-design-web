<template>
  <div>
    不使用fetch，使用geocoderHandler。
    <br />
    <c-map-select
      v-model:modelValue="value"
      :map-type="mapType"
      isInternational
      :geocoderHandler="geocoderHandler"
      clearable
      :map-key="mapKey || undefined"
      :mapStyle="{
        height: '300px',
      }"
      :valueKeyAlias="valueMap"
      :valueKeyScope="valueList"
      @change="changeHandler" />
    <template v-if="fetch">
      使用fetch，需要配置token。
      <c-map-select
        v-model:modelValue="value"
        show-name
        :map-type="mapType"
        isInternational
        enableGisSearch
        clearable
        :mapStyle="{
          height: '300px',
        }"
        :fetch="fetch"
        :valueKeyAlias="valueMap"
        :valueKeyScope="valueList"
        @change="changeHandler" />
    </template>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from 'vue'

export default defineComponent({
  setup() {
    const token = ref<string>('')
    const mapType = ref<'amaps' | 'google' | 'qqmaps'>('amaps')
    const fetch = ref<any>()
    const mapKey = ref<string>('')
    // 逆地理走 Google 官方 Geocoder（需要有效的 Google JSAPI key）
    const geocoderHandler = async (lng: number, lat: number) => {
      if (!lng || !lat) {
        return {}
      }
      const google = (window as any).google
      return new Promise((resolve) => {
        if (!google?.maps?.Geocoder) {
          resolve({ address: `${lat},${lng}`, name: `${lat},${lng}`, latitude: lat, longitude: lng })
          return
        }
        new google.maps.Geocoder().geocode(
          { location: { lat, lng } },
          (results: any, status: string) => {
            if (status === 'OK' && results?.[0]) {
              const r = results[0]
              resolve({
                address: r.formatted_address,
                name: r.formatted_address,
                latitude: lat, // 返回传入的原始经纬度，避免坐标转换带来的偏差
                longitude: lng,
              })
            } else {
              resolve({ address: `${lat},${lng}`, name: `${lat},${lng}`, latitude: lat, longitude: lng })
            }
          },
        )
      })
    }

    function changeHandler(changeValue: any, innerValue: any) {
    }

    function init() {
      token.value = localStorage.getItem('token') || ''
      mapType.value = (localStorage.getItem('mapType') as any) || 'amaps'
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

    return { mapType, token, mapKey, value, changeHandler, geocoderHandler, fetch, valueList, valueMap }
  },
})
</script>
