<script setup>
import { reactive, ref, useId } from 'vue'

const id = useId()
const form = ref()
const model = reactive({ a: 'A initial', b: 'B initial' })
const field = ref('a')
const submissions = ref(0)
const result = ref('-')
function reset() {
  if (field.value) form.value?.resetFields(field.value)
}
function submitted(data) {
  submissions.value++
  result.value = data.errors ? 'invalid' : 'valid'
}
</script>
<template>
  <section>
    <p>The same item retains a separate initial value for each field.</p>
    <c-radio-group
      v-model="field"
      variant="enclosed"
      size="sm"
      aria-label="Bound field"
      :options="[
        { label: 'Bind A', value: 'a' },
        { label: 'Bind B', value: 'b' },
        { label: 'Unbind', value: '' },
      ]"
    />
    <c-form ref="form" :model="model" edit-mode="direct" @submit="submitted">
      <c-form-item
        :field="field"
        :label="field ? 'Field ' + field.toUpperCase() : 'Unbound'"
        :for="id"
        required
        feedback
        :validate-trigger="[]"
      >
        <c-input v-if="field" :id="id" v-model="model[field]" edit-mode="direct" />
        <span v-else>No bound field</span>
      </c-form-item>
      <c-space>
        <c-button html-type="button" :disabled="!field" @click="reset">Reset current</c-button>
        <c-button html-type="submit" :disabled="!field">Validate and submit</c-button>
      </c-space>
    </c-form>
    <p role="status">
      Field: {{ field || '-' }}; submissions: {{ submissions }}; result:
      {{ result }}
    </p>
    <pre class="field-model">{{ JSON.stringify(model) }}</pre>
  </section>
</template>
