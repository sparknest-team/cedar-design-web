import type { CedarLang } from '../types'

export const mapDefaultLocale: Pick<CedarLang, 'map'> = {
  map: {
    initError: '地图初始化失败',
    retry: '重试',
    searchPlaceholder: '搜索地点或输入 经度,纬度',
    title: '地址选择',
    noData: '暂无匹配地点',
    dragAndSelectTips: '拖动地图或搜索地址，选择定位点位置',
    locateMe: '定位到当前位置',
    locateFailed: '定位失败，请检查定位权限',
    editAddress: '编辑地址',
    noSdkTips: '当前处于本地选点模式，配置地图 SDK 密钥后可加载在线底图',
  },
}
