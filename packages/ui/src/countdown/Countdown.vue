<template>
  <div :class="n()">
    <slot v-bind="timeData">{{ showTime }}</slot>
  </div>
</template>

<script lang="ts" setup>
import { createNamespace } from '../_utils/global-config'
import { countdownProps, type CountdownEmits, type CountdownExpose, type CountdownSlots } from './props'
import { useCountdown } from './use-countdown'

defineOptions({
  name: createNamespace('countdown').name,
})

const { n } = createNamespace('countdown')
const props = defineProps(countdownProps)
const emit = defineEmits<CountdownEmits>()
defineSlots<CountdownSlots>()

const { showTime, timeData, start, pause, reset } = useCountdown(props, emit)

defineExpose<CountdownExpose>({
  start,
  pause,
  reset,
})
</script>
