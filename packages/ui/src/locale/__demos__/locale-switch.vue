<script setup lang="ts">
import { computed, ref } from 'vue'
import cedarEnUS from '@cedar-design/ui-vue/locale/en-US'
import cedarFaIR from '@cedar-design/ui-vue/locale/fa-IR'
import cedarJaJP from '@cedar-design/ui-vue/locale/ja-JP'
import cedarZhCN from '@cedar-design/ui-vue/locale/zh-CN'
import cedarZhTW from '@cedar-design/ui-vue/locale/zh-TW'

const options = [
  { code: 'zh-CN', label: '简体中文 (zh-CN)', pack: cedarZhCN },
  { code: 'en-US', label: 'English (en-US)', pack: cedarEnUS },
  { code: 'zh-TW', label: '繁體中文 (zh-TW)', pack: cedarZhTW },
  { code: 'ja-JP', label: '日本語 (ja-JP)', pack: cedarJaJP },
  { code: 'fa-IR', label: 'فارسی (fa-IR · RTL)', pack: cedarFaIR },
] as const

const activeCode = ref<(typeof options)[number]['code']>('zh-CN')
const selectedDate = ref('2026-04-08')
const activePack = computed(() => options.find((item) => item.code === activeCode.value)?.pack ?? cedarZhCN)
const activeDir = computed(() => (activeCode.value === 'fa-IR' ? 'rtl' : 'ltr'))
</script>

<template>
  <c-space direction="column" fill>
    <c-space wrap>
      <c-button
        v-for="item in options"
        :key="item.code"
        size="sm"
        :status="activeCode === item.code ? 'primary' : 'default'"
        :variant="activeCode === item.code ? 'default' : 'outline'"
        :aria-pressed="activeCode === item.code"
        @click="activeCode = item.code"
      >
        {{ item.label }}
      </c-button>
    </c-space>

    <c-config-provider :locale="activePack" :dir="activeDir">
      <c-space direction="column" fill>
        <c-alert closable status="info">
          当前子树语言：{{ activeCode }}（阅读方向：{{ activeDir.toUpperCase() }}），仅作用于此容器内部组件。
        </c-alert>
        <c-date v-model="selectedDate" />
        <c-pagination :total="86" show-total show-jumper show-page-size />
        <c-empty />
      </c-space>
    </c-config-provider>
  </c-space>
</template>
