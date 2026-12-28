<script setup>
import { computed, ref } from 'vue'

const initialModel = () => ({
  title: 'Equipment inspection',
  department: 'design',
  date: undefined,
  time: undefined,
})
const model = ref(initialModel())
const departments = [
  { value: 'dev', label: 'Engineering' },
  { value: 'design', label: 'Design' },
  { value: 'ops', label: 'Operations department' },
]
const committed = computed(() =>
  JSON.stringify({
    title: model.value.title,
    department: model.value.department,
    date: model.value.date ?? null,
    time: model.value.time ?? null,
  }),
)
function reset() {
  model.value = initialModel()
}
</script>
<template>
  <c-space direction="column" class="platform-presentation-demo">
    <p>Desktop fields open the panel in place. Select an item to see the submitted model.</p>
    <c-form :model="model" layout="vertical">
      <c-form-item label="Task name" field="title"
        ><c-input v-model="model.title" edit-mode="direct" placeholder="Enter task name"
      /></c-form-item>
      <c-form-item label="Responsible department" field="department"
        ><c-select v-model="model.department" :options="departments" edit-mode="direct" placeholder="Select department"
      /></c-form-item>
      <c-form-item label="Execution date" field="date"
        ><c-date v-model="model.date" edit-mode="direct" placeholder="Select date"
      /></c-form-item>
      <c-form-item label="Execution time" field="time"
        ><c-time v-model="model.time" edit-mode="direct" placeholder="Select time"
      /></c-form-item>
    </c-form>
    <div class="platform-presentation-demo__model">
      <strong>Submitted model</strong><output aria-label="Submitted model" role="status">{{ committed }}</output>
    </div>
    <c-button @click="reset">Reset this example</c-button>
  </c-space>
</template>
<style scoped>
.platform-presentation-demo {
  width: 100%;
  min-width: 0;
}
.platform-presentation-demo__model {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  background: var(--c-sys-color-surface-muted);
  color: var(--c-sys-color-content-primary);
}
.platform-presentation-demo__model output {
  display: block;
  margin-top: 8px;
  overflow-wrap: anywhere;
  font-size: 12px;
}
</style>
