<template>
  <div v-if="showNow || showConfirm || $slots.default" :class="n()">
    <slot
      v-bind="{
        confirm: () => emit('confirm'),
        disabled: !canConfirm,
        selectNow: () => emit('select-now'),
        nowDisabled,
      }"
    >
      <Button v-if="showNow" variant="outline" size="xs" :disabled="nowDisabled" @click="emit('select-now')">{{
        nowText
      }}</Button>
      <Button v-if="showConfirm" status="primary" size="xs" :disabled="!canConfirm" @click="emit('confirm')">{{
        confirmText
      }}</Button>
    </slot>
  </div>
</template>
<script setup lang="ts">
import { createNamespace } from '../_utils/global-config'
import Button from '../button/base'
import { usePanelActionsLocale } from './presentation/use-panel-actions-locale'

defineOptions({ name: createNamespace('date-panel-actions').name })
const { n } = createNamespace('date-panel-actions')
defineProps<{ showNow: boolean; showConfirm: boolean; nowDisabled: boolean; canConfirm: boolean }>()
const emit = defineEmits<{ 'select-now': []; confirm: [] }>()
const { nowText, confirmText } = usePanelActionsLocale()
</script>
