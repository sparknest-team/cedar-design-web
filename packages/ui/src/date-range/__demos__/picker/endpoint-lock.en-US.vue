<script setup>
import { ref } from 'vue'

const value = ref(['2026-09-10', '2026-09-15'])
const lockStart = ref(true)
const lockEnd = ref(false)
const confirms = ref(0)
const selections = ref(0)
</script>

<template>
  <section class="date-range-lock-demo">
    <p>
      Lock one endpoint and confirm a change to the other. Lock both to prevent selection. Changing locks preserves the
      draft.
    </p>
    <c-checkbox v-model="lockStart"> Lock start</c-checkbox>
    <c-checkbox v-model="lockEnd"> Lock end</c-checkbox>
    <c-button html-type="button" @click="value = ['2026-09-18', '2026-09-22']">Set range to 18–22</c-button>
    <c-date-range-picker
      v-model="value"
      :disable-confirm="false"
      :disabled="[lockStart, lockEnd]"
      @select="selections++"
      @confirm="confirms++"
    />
    <p role="status">Selections: {{ selections }}; Confirmations: {{ confirms }}</p>
    <output>{{ value }}</output>
  </section>
</template>
