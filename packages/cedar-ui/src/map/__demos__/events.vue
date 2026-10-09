<template>
  <div>
    <p>监听 <code>init</code> / <code>change</code> / <code>loading:address</code> / <code>loaded:address</code> / <code>clear</code> 全部事件（打开弹窗、拖动地图、搜索选点、清空以观察时序）：</p>
    <c-map-select
      v-model="value"
      show-name
      :map-type="mapType"
      :map-key="mapKey || undefined"
      :security-js-code="mapType === 'amaps' ? legacySecurityJsCode : undefined"
      :geocoderHandler="geocoderHandler"
      :mapStyle="{ height: '300px' }"
      clearable
      @init="(v: any, f: any) => onEvent('init', v, f)"
      @change="(v: any, i: any) => onEvent('change', v, i)"
      @loading:address="() => onEvent('loading:address')"
      @loaded:address="() => onEvent('loaded:address')"
      @clear="() => onEvent('clear')" />
    <div class="event-log">
      <div v-for="(item, i) in logs.slice().reverse()" :key="i" class="event-item">
        <span class="event-time">{{ item.time }}</span>
        <span class="event-name">{{ item.name }}</span>
        <span class="event-detail">{{ item.detail }}</span>
      </div>
      <div v-if="!logs.length" class="event-empty">暂无事件，打开弹窗试试</div>
    </div>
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
    const logs = ref<{ time: string; name: string; detail: string }[]>([])
    const onEvent = (name: string, ...args: any[]) => {
      const detail = args.length
        ? JSON.stringify(args[0]).slice(0, 80)
        : ''
      logs.value.push({
        time: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
        name,
        detail,
      })
      if (logs.value.length > 20) {
        logs.value = logs.value.slice(-20)
      }
    }
    return { mapType, mapKey, legacySecurityJsCode, geocoderHandler, value, logs, onEvent }
  },
})
</script>
<style scoped>
.event-log {
  margin-top: 12px;
  max-height: 200px;
  overflow: auto;
  border: 1px solid var(--c-color-border-2, #e5e6eb);
  border-radius: 4px;
  padding: 8px 12px;
  font-size: 12px;
  font-family: monospace;
}
.event-item {
  display: flex;
  gap: 12px;
  padding: 2px 0;
}
.event-time {
  color: var(--c-color-text-3, #86909c);
}
.event-name {
  color: rgb(var(--c-primary-6, 22, 93, 255));
  min-width: 130px;
}
.event-empty {
  color: var(--c-color-text-3, #86909c);
}
</style>
