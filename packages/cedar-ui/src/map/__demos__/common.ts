import { ref } from 'vue'

/**
 * demo 公共配置：key 注入（localStorage，由「特殊说明」demo 管理）与
 * 高德 JSAPI Geocoder 逆地理（无后端环境下的真实数据演示）。
 */
export function useDemoMapConfig() {
  const vendor = ref<'amap' | 'qqmap' | 'google' | 'bmapgl'>(
    (localStorage.getItem('mapVendor') as any) || 'amap',
  )
  const mapKey = ref(localStorage.getItem('mapKey') || '')
  // 与组件内置历史 key 配套的高德安全密钥
  const legacySecurityJsCode = atob('NDA1NTg5NTM3MTViZjA5ZDQ5ZGM2NTc2OWM0YjZjZTQ=')
  return { vendor, mapKey, legacySecurityJsCode }
}

/** 高德 JSAPI 自带 Geocoder 插件做真实逆地理（与地图同把 JSAPI key，无需后端） */
export function createAmapGeocoderHandler() {
  let geocoder: any
  return async (lng: number, lat: number) => {
    if (!lng || !lat) {
      return {}
    }
    const AMap = (window as any).AMap
    return new Promise((resolve) => {
      if (!AMap?.Geocoder) {
        resolve({ address: `${lat},${lng}`, name: `${lat},${lng}`, latitude: lat, longitude: lng })
        return
      }
      if (!geocoder) geocoder = new AMap.Geocoder({ radius: 1000 })
      geocoder.getAddress(new AMap.LngLat(lng, lat), (status: string, result: any) => {
        if (status === 'complete' && result?.info === 'OK') {
          const rc = result.regeocode
          const ac = rc.addressComponent || {}
          const adcode = ac.adcode || ''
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
            latitude: lat,
            longitude: lng,
          })
        } else {
          resolve({ address: `${lat},${lng}`, name: `${lat},${lng}`, latitude: lat, longitude: lng })
        }
      })
    })
  }
}
