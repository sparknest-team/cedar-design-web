<script setup lang="ts">
import { reactive, useId } from 'vue'

const demoId = useId()
const model = reactive({ name: '', notes: '' })
</script>

<template>
  <c-form :model="model" layout="vertical">
    <c-form-item
      field="name"
      label="Public name"
      required
      show-colon
      tooltip="Your name appears on your profile."
      :for="`${demoId}-name`"
    >
      <c-input :id="`${demoId}-name`" v-model="model.name" placeholder="Enter a public name" />
    </c-form-item>
    <c-form-item field="notes" label-component="div" :content-flex="false" content-class="decoration-grid">
      <template #label><span :id="`${demoId}-notes-label`">Notes</span></template>
      <c-input :aria-labelledby="`${demoId}-notes-label`" v-model="model.notes" placeholder="Custom content layout" />
      <small>content-flex=false and arrange the layout in your application.</small>
    </c-form-item>
  </c-form>
</template>

<style scoped>
.decoration-grid {
  display: grid;
  gap: 8px;
}
</style>
