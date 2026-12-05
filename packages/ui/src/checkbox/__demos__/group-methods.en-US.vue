<script setup lang="ts">
import { ref } from 'vue'
import type { CheckboxGroupInstance } from '@cedar-design/ui-vue'

const group = ref<CheckboxGroupInstance>()
const value = ref<Array<string | number | boolean>>(['remote', 'locked', 'a'])
const reverse = ref(false)
const proposal = ref<Array<string | number | boolean>>([])
const options = [
  { value: 'a', label: 'Task A' },
  { value: 'b', label: 'Task B' },
  { value: 'c', label: 'Task C' },
  { value: 'locked', label: 'Read only; selection retained', readonly: true },
  { value: 'disabled', label: 'Disabled; no interaction', disabled: true },
]
</script>

<template>
  <section class="group-methods-demo">
    <p>
      Up to 4 items (including unloaded remote).Check all/Invert selection while retaining read-only and unloaded
      selections.
    </p>
    <c-checkbox-group
      ref="group"
      v-model="value"
      :options="reverse ? [...options].reverse() : options"
      :max="4"
      orientation="vertical"
    />
    <c-space wrap>
      <c-button @click="proposal = group?.checkAll() ?? []">Check all</c-button>
      <c-button @click="proposal = group?.inverseAll() ?? []">Invert</c-button>
      <c-button @click="reverse = !reverse">Reorder options</c-button>
    </c-space>
    <p>Current value: {{ JSON.stringify(value) }}</p>
    <p>Return value: {{ JSON.stringify(proposal) }}</p>
  </section>
</template>

<style scoped>
.group-methods-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.group-methods-demo p {
  margin: 0;
}
</style>
