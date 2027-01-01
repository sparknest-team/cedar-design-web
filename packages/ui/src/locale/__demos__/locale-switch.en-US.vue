<script setup lang="ts">
import { computed, ref } from 'vue'
import cedarEnUS from '@cedar-design/ui-vue/locale/en-US'
import cedarFaIR from '@cedar-design/ui-vue/locale/fa-IR'
import cedarJaJP from '@cedar-design/ui-vue/locale/ja-JP'
import cedarZhCN from '@cedar-design/ui-vue/locale/zh-CN'
import cedarZhTW from '@cedar-design/ui-vue/locale/zh-TW'

const options = [
  { code: 'en-US', label: 'English (en-US)', pack: cedarEnUS },
  { code: 'zh-CN', label: 'Simplified Chinese (zh-CN)', pack: cedarZhCN },
  { code: 'zh-TW', label: 'Traditional Chinese (zh-TW)', pack: cedarZhTW },
  { code: 'ja-JP', label: 'Japanese (ja-JP)', pack: cedarJaJP },
  { code: 'fa-IR', label: 'Persian (fa-IR · RTL)', pack: cedarFaIR },
] as const

const activeCode = ref<(typeof options)[number]['code']>('en-US')
const selectedDate = ref('2026-04-08')
const activePack = computed(() => options.find((item) => item.code === activeCode.value)?.pack ?? cedarEnUS)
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
          Active subtree locale: {{ activeCode }} (direction: {{ activeDir.toUpperCase() }}), isolated to this
          container.
        </c-alert>
        <c-date v-model="selectedDate" />
        <c-pagination :total="86" show-total show-jumper show-page-size />
        <c-empty />
      </c-space>
    </c-config-provider>
  </c-space>
</template>
