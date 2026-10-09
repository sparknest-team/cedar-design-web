/**
 * CMapProvider：密钥与状态的注入层（P2 核心组件）。
 *
 * 三通道 key 注入（优先级从高到低）：
 *   1. <CMapProvider :api-promise="...">   — SSR/微前端/自管加载逃生口
 *   2. <CMapProvider :map-key="...">       — 页面级覆盖
 *   3. initCedarMap({...}) 全局初始化       — app 级单例
 *
 * 职责：合并三级配置 → provide 注入 → 向下广播 MapStatus。
 */
import { defineComponent, provide, ref, watch, type PropType } from 'vue'
import { createNamespace } from '../../_utils/global-config'
import { mapConfigKey, mapStatusKey, type MapProviderConfig, type MapStatus } from './protocol'

const { name } = createNamespace('map-provider')

// ---- 全局单例配置（app 级，main.ts 中调用）----

let globalConfig: MapProviderConfig | undefined

export function initCedarMap(config: MapProviderConfig): void {
  globalConfig = config
}

export function getGlobalMapConfig(): MapProviderConfig | undefined {
  return globalConfig
}

export default defineComponent({
  name,

  props: {
    /** 厂商 JSAPI key（页面级覆盖全局） */
    mapKey: {
      type: String,
      default: undefined,
    },
    /** 高德安全密钥 */
    securityJsCode: {
      type: String,
      default: undefined,
    },
    /** 完全接管加载：外部传入 SDK 加载 Promise（SSR/微前端逃生口） */
    apiPromise: {
      type: Object as PropType<Promise<unknown>>,
      default: undefined,
    },
  },

  setup(props, { slots }) {
    const status = ref<MapStatus>({ phase: 'loading' })

    // 合并三级配置：prop > 全局
    const mergedConfig: MapProviderConfig = {
      key: props.mapKey ?? globalConfig?.key,
      securityJsCode: props.securityJsCode ?? globalConfig?.securityJsCode,
      vendor: globalConfig?.vendor,
      plugins: globalConfig?.plugins,
    }

    provide(mapConfigKey, mergedConfig)
    provide(mapStatusKey, status)

    // apiPromise 逃生口：外部加载完成时更新状态
    if (props.apiPromise) {
      props.apiPromise.then(
        () => {
          status.value = { phase: 'ready' }
        },
        (error) => {
          status.value = { phase: 'error', error }
        },
      )
    }

    // 响应式跟随 prop 变化（仅 mapKey/securityJsCode 级）
    watch(
      () => [props.mapKey, props.securityJsCode],
      () => {
        mergedConfig.key = props.mapKey ?? globalConfig?.key
        mergedConfig.securityJsCode = props.securityJsCode ?? globalConfig?.securityJsCode
      },
    )

    return () => slots.default?.()
  },
})
