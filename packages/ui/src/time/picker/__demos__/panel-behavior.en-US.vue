<script setup>
import { ref } from 'vue'

const value = ref('09:30')
const immediate = ref(false)
const confirmations = ref(0)
const hideDisabled = ref(false)
const readonly = ref(false)
const disabledHours = () => [0, 1, 2, 3, 4, 5, 6, 7]
</script>

<template>
  <c-space direction="column" size="12px" style="width: 100%">
    <c-checkbox v-model="immediate"> Commit without confirmation</c-checkbox>
    <c-checkbox v-model="hideDisabled"> Hide disabled hours (00–07)</c-checkbox>
    <c-checkbox v-model="readonly"> Read only (including confirmation)</c-checkbox>
    <c-button variant="outline" @click="value = '13:45'"
      >Update externally to 13:45, Overwrite unsubmitted draft</c-button
    >
    <c-time-picker
      v-model="value"
      @confirm="confirmations++"
      format="HH:mm"
      :disable-confirm="immediate"
      :hide-disabled-options="hideDisabled"
      :readonly="readonly"
      :disabled-hours="disabledHours"
    >
      <template #extra><p>For extra information use extra slot. Select a draft and confirm to submit.</p></template>
    </c-time-picker>
    <span>Valid confirmations: {{ confirmations }}</span>
    <span>Committed value: {{ value }}</span>
    <p>Selection updates the draft. Confirm to update the submitted value above.</p>
  </c-space>
</template>
