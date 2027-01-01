<script setup lang="ts">
import { computed, ref } from 'vue'
import type { MapValue } from '@cedar-design/ui-vue'

type InteractionMode = 'editable' | 'readonly' | 'disabled' | 'read-pretty'
type TriggerEditMode = 'direct' | 'click' | 'dblclick'

const interactionMode = ref<InteractionMode>('editable')
const editMode = ref<TriggerEditMode>('direct')
const showEditButton = ref(true)

const location = ref<MapValue | null>({
  longitude: 121.473701,
  latitude: 31.230416,
  name: "People's Square",
  address: '200 Renmin Avenue, Huangpu District, Shanghai',
  province: 'Shanghai',
  city: 'Shanghai',
})

const isDisabled = computed(() => interactionMode.value === 'disabled')
const isReadonly = computed(() => interactionMode.value === 'readonly')
const isReadPretty = computed(() => interactionMode.value === 'read-pretty')
const isMapReadonly = computed(() => interactionMode.value === 'readonly' || interactionMode.value === 'read-pretty')

const modeHint = computed(() => {
  if (interactionMode.value === 'disabled') {
    return 'Disabled: both MapSelect and inline Map lock all interactions.'
  }
  if (interactionMode.value === 'readonly') {
    return 'Readonly: inline Map remains pannable/zoomable for viewing, while location updates, locate, and address editing are blocked; MapSelect keeps display text without opening the dialog.'
  }
  if (interactionMode.value === 'read-pretty') {
    return 'Read-pretty: MapSelect switches to pure read presentation while inline Map stays in readonly viewing mode.'
  }
  if (editMode.value === 'dblclick') {
    return 'Editable (dblclick): renders as a borderless reference with a hover edit icon; double-click (or click the edit icon / press Enter / Space / F2) to open the picker dialog.'
  }
  if (editMode.value === 'click') {
    return 'Editable (click): renders as a borderless reference with a hover edit icon; click (or click the edit icon / press Enter / Space / F2) to open the picker dialog.'
  }
  return 'Editable (direct): renders as a standard bordered field trigger; click to open the picker dialog, while inline Map supports search, drag-to-pick, and address fine-tuning.'
})
</script>

<template>
  <c-space direction="column" align="stretch">
    <c-space wrap align="center">
      <span>Interaction state:</span>
      <c-radio-group
        v-model="interactionMode"
        aria-label="Interaction state"
        variant="enclosed"
        size="sm"
        :options="[
          { label: 'Editable', value: 'editable' },
          { label: 'Readonly', value: 'readonly' },
          { label: 'Disabled', value: 'disabled' },
          { label: 'Read-pretty', value: 'read-pretty' },
        ]"
      />
    </c-space>

    <c-space wrap align="center">
      <span>MapSelect edit-mode:</span>
      <c-radio-group
        v-model="editMode"
        aria-label="MapSelect edit trigger mode"
        variant="enclosed"
        size="sm"
        :disabled="interactionMode !== 'editable'"
        :options="[
          { label: 'direct', value: 'direct' },
          { label: 'click', value: 'click' },
          { label: 'dblclick', value: 'dblclick' },
        ]"
      />
      <c-space align="center" :size="8">
        <span>Address edit button:</span>
        <c-switch v-model="showEditButton" aria-label="Show address edit button" />
      </c-space>
    </c-space>

    <p role="status">
      {{ modeHint }} Current location:
      {{ location ? `${location.name ? `${location.name} · ` : ''}${location.address || '-'}` : 'None' }}
    </p>

    <c-map-select
      v-model="location"
      :edit-mode="editMode"
      :disabled="isDisabled"
      :readonly="isReadonly"
      :read-pretty="isReadPretty"
      :show-edit-button="showEditButton"
      show-name
      clearable
      :empty-value="null"
      placeholder="Select location"
    />

    <c-map
      v-model="location"
      :disabled="isDisabled"
      :readonly="isMapReadonly"
      :show-edit-button="showEditButton"
      show-name
      style="height: 300px"
    />
  </c-space>
</template>
