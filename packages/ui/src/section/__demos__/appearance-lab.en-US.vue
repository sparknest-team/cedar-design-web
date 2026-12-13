<script setup>
import { reactive as __demoReactive, computed as demoComputed, ref as demoRef, ref } from 'vue'

const showMarker = ref(true)
const __demoAppearance = __demoReactive({ variant: 'heading-line', size: 'md', status: 'default' })
const demoCompareFields = [
  { name: 'variant', values: ['heading-line', 'plain', 'tonal', 'outline'] },
  { name: 'size', values: ['xs', 'sm', 'md', 'lg', 'xl'] },
  { name: 'status', values: ['default', 'info', 'success', 'warning', 'danger'] },
]
const demoCompareAxis = demoRef('variant')
const demoComparedOptions = demoComputed(
  () => demoCompareFields.find((field) => field.name === demoCompareAxis.value)?.values ?? [],
)
</script>
<template>
  <c-space direction="column" :size="16">
    <c-form layout="vertical">
      <c-form-item layout="vertical" size="sm" label="variant">
        <c-radio-group
          v-model="__demoAppearance['variant']"
          aria-label="variant"
          :options="[
            { label: 'heading-line', value: 'heading-line' },
            { label: 'plain', value: 'plain' },
            { label: 'tonal', value: 'tonal' },
            { label: 'outline', value: 'outline' },
          ]"
          variant="enclosed"
          size="sm"
        />
      </c-form-item>
      <c-form-item layout="vertical" size="sm" label="size">
        <c-radio-group
          v-model="__demoAppearance['size']"
          aria-label="size"
          :options="[
            { label: 'xs', value: 'xs' },
            { label: 'sm', value: 'sm' },
            { label: 'md', value: 'md' },
            { label: 'lg', value: 'lg' },
            { label: 'xl', value: 'xl' },
          ]"
          variant="enclosed"
          size="sm"
        />
      </c-form-item>
      <c-form-item layout="vertical" size="sm" label="status">
        <c-radio-group
          v-model="__demoAppearance['status']"
          aria-label="status"
          :options="[
            { label: 'default', value: 'default' },
            { label: 'info', value: 'info' },
            { label: 'success', value: 'success' },
            { label: 'warning', value: 'warning' },
            { label: 'danger', value: 'danger' },
          ]"
          variant="enclosed"
          size="sm"
        />
      </c-form-item>
    </c-form>
    <p class="demo-config-comparison-hint">
      Compare one dimension while keeping the other settings and content identical. Input specimens share the same
      value.
    </p>
    <c-radio-group
      v-model="demoCompareAxis"
      aria-label="Compare configuration"
      :options="demoCompareFields.map((field) => ({ label: field.name, value: field.name }))"
    />
    <div class="demo-config-comparison">
      <section v-for="sample in demoComparedOptions" :key="String(sample)">
        <p>
          <code>{{ demoCompareAxis }}={{ sample }}</code>
        </p>
        <c-section
          title="Deployment summary"
          description="Compare section surface, divider and marker styles."
          :show-marker="showMarker"
          v-bind="{ ...__demoAppearance, [demoCompareAxis]: sample }"
          >Region: ap-east-1</c-section
        >
      </section>
    </div>
  </c-space>
</template>

<style scoped>
.demo-config-comparison {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: 20px;
  min-width: 0;
  max-width: 100%;
}
.demo-config-comparison > section {
  min-width: 0;
}
.demo-config-comparison p {
  margin: 0 0 8px;
}
</style>
