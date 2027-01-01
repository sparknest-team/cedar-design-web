<script setup lang="ts">
import { ref } from 'vue'
import type { MapValue } from '@cedar-design/ui-vue'

const variant = ref<'outline' | 'filled' | 'standard'>('outline')
const place = ref<MapValue | null>({
  longitude: 121.4737,
  latitude: 31.2304,
  name: 'Shanghai R&D Center',
  address: '200 Renmin Avenue, Huangpu District, Shanghai',
})
</script>

<template>
  <c-space direction="column">
    <c-radio-group
      v-model="variant"
      :options="[
        { label: 'outline', value: 'outline' },
        { label: 'filled', value: 'filled' },
        { label: 'standard', value: 'standard' },
      ]"
    />
    <c-map-select v-model="place" :variant="variant" show-name clearable :empty-value="null" />
    <c-map-select :model-value="place" :variant="variant" readonly />
    <c-map-select :model-value="place" :variant="variant" disabled />
    <c-map-select :model-value="place" read-pretty show-name>
      <template #read="{ text, coordinates }">
        <span>{{ text }}{{ coordinates ? ` [${coordinates[0]}, ${coordinates[1]}]` : '' }}</span>
      </template>
    </c-map-select>
  </c-space>
</template>
