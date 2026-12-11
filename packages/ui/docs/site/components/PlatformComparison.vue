<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import EnglishPresentation from '../../../src/form/__demos__/platform-presentation.en-US.vue'
import CedarPresentation from '../../../src/form/__demos__/platform-presentation.vue'
const route = useRoute()
const english = computed(() => route.path.startsWith('/en-US/'))
const language = computed(() => english.value ? 'en-US' : 'zh-CN')
const desktopSource = computed(() => english.value
  ? '/en-US/components/form/#platform-presentation'
  : '/zh-CN/components/form/#桌面与移动的同场景展示')
const mobileOrigin = computed(() => {
  const origin = typeof window !== 'undefined' && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname) ? 'http://localhost:8080' : 'https://maple.show/vue'
  return origin
})
const mobileGuide = computed(() => `${mobileOrigin.value}/${language.value}/components/form/#${english.value ? 'matching-desktop-mobile-scenarios' : '桌面与移动的同场景展示'}`)
</script>
<template>
  <div class="platform-comparison">
    <section class="platform-comparison__desktop" :aria-label="english ? 'Cedar desktop fields' : 'Cedar 桌面字段'">
      <h3>{{ english ? 'Cedar: inline editing' : 'Cedar：当前位置编辑' }}</h3><p>{{ english ? 'Select, date and time fields open inline.' : '选择、日期和时间字段使用 inline。' }}</p>
      <component :is="english ? EnglishPresentation : CedarPresentation" />
      <RouterLink :to="desktopSource">{{ english ? 'View desktop example and source' : '查看桌面示例与源码' }}</RouterLink>
    </section>
    <section class="platform-comparison__mobile" :aria-label="english ? 'Maple mobile preview' : 'Maple 手机预览'">
      <h3>{{ english ? 'Maple: popup editing' : 'Maple：Popup 编辑' }}</h3><p>{{ english ? 'Choose a department, date or time in the mobile preview.' : '在手机预览中点击部门、日期或时间。' }}</p>
      <iframe :src="mobileGuide" :title="english ? 'Maple popup fields and saved values' : 'Maple Popup 字段与已提交模型'" loading="lazy" />
      <a :href="mobileGuide" target="_blank" rel="noopener noreferrer">{{ english ? 'Open mobile example' : '单独打开移动端示例' }} ↗</a>
    </section>
  </div>
</template>
<style scoped>
.platform-comparison { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,346px); gap: 24px; align-items: start; }
.platform-comparison section { min-width: 0; }
.platform-comparison h3 { margin: 0 0 12px; }
.platform-comparison iframe { display: block; width: 100%; height: 820px; border: 1px solid var(--c-color-border-2); border-radius: 12px; background: var(--c-color-bg-1); }
@media(max-width: 1000px) { .platform-comparison { grid-template-columns: minmax(0,1fr); } .platform-comparison__mobile { width: min(100%, 390px); } }
</style>
