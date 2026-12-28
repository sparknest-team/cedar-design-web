<script setup lang="ts">
import { ref } from 'vue'

const model = ref<{
  days: [string, string]
  months: [string, string]
  years: [string, string]
}>({
  days: ['2026-12-29', '2027-01-03'],
  months: ['2026-11', '2027-02'],
  years: ['2098', '2102'],
})
const disabledDay = (date: Date) => date.getFullYear() === 2027 && date.getMonth() === 0 && date.getDate() === 1
const disabledMonth = (date: Date) => date.getFullYear() === 2026 && date.getMonth() === 11
const disabledYear = (date: Date) => date.getFullYear() === 2100
</script>
<template>
  <c-space direction="column" :size="16">
    <c-form :model="model">
      <c-form-item field="days" label="Dates across months"
        ><c-date-range v-model="model.days" value-format="YYYY-MM-DD" :disabled-date="disabledDay"
      /></c-form-item>
      <c-form-item field="months" label="Months across years"
        ><c-date-range v-model="model.months" type="month" value-format="YYYY-MM" :disabled-date="disabledMonth"
      /></c-form-item>
      <c-form-item field="years" label="Years across pages"
        ><c-date-range v-model="model.years" type="year" value-format="YYYY" :disabled-date="disabledYear"
      /></c-form-item>
    </c-form>
    <pre class="form-model-output">{{ JSON.stringify(model, null, 2) }}</pre>
  </c-space>
</template>

<style scoped>
.form-model-output {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  max-height: 240px;
  margin: 0;
  padding: 12px;
  overflow: auto;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  border-radius: 6px;
  background: var(--c-sys-color-surface-muted);
  color: var(--c-sys-color-content-secondary);
  font-size: 12px;
  line-height: 1.6;
}
</style>
