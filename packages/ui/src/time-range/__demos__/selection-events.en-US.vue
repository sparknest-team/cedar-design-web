<script setup>
import { ref } from 'vue'
import { getLocale } from '@cedar-design/ui-vue'

const value = ref(['09:00', '18:00'])
const immediate = ref(false)
const readonly = ref(false)
const disabled = ref(false)
const events = ref([])
function record(name, value, dates) {
  const times = Array.isArray(dates)
    ? dates.map((date) => (date == null ? undefined : date.toLocaleTimeString(getLocale())))
    : dates == null
      ? undefined
      : dates.toLocaleTimeString(getLocale())
  events.value = [JSON.stringify({ event: name, value: value ?? null, time: times ?? null }), ...events.value].slice(
    0,
    5,
  )
}
</script>

<template>
  <c-space direction="column" size="12px" style="width: 100%">
    <c-checkbox v-model="readonly"> Read-only: focus allowed, edits blocked</c-checkbox>
    <c-checkbox v-model="disabled"> Disabled: focus released, edits blocked</c-checkbox>
    <c-checkbox v-model="immediate"> Commit immediately on selection</c-checkbox>
    <p>select Record draft, change records the submission. Cancel keeps the model. Clearing returns undefined.</p>
    <c-time-range
      v-model="value"
      :disable-confirm="immediate"
      :readonly="readonly"
      :disabled="disabled"
      format="HH:mm"
      clearable
      @select="(value, dates) => record('select', value, dates)"
      @change="(value, dates) => record('change', value, dates)"
      @clear="record('clear')"
      @click="record('click')"
      @open-change="(open) => record('open-change', open)"
      @focus="record('focus')"
      @blur="record('blur')"
    />
    <span>Model: {{ value === undefined ? 'undefined' : value }}</span>
    <c-button variant="outline" @click="value = ['15:30', '18:00']">Replace model externally</c-button>
    <small>Replacing the value updates the display without triggering select or change.</small>
    <div v-for="(event, index) in events" :key="index" style="overflow-wrap: anywhere">
      {{ event }}
    </div>
  </c-space>
</template>
