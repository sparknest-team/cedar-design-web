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
    <p>同一个 FormItem 切换 A/B：编辑后重置，各自回到第一次绑定时的初值。</p>
    <c-radio-group
      v-model="field"
      variant="enclosed"
      size="sm"
      aria-label="绑定字段"
      :options="[
        { label: '绑定 A', value: 'a' },
        { label: '绑定 B', value: 'b' },
        { label: '取消绑定', value: '' },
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
        <span v-else>尚未绑定字段</span>
      </c-form-item>
      <c-space>
        <c-button html-type="button" :disabled="!field" @click="reset">重置当前字段</c-button>
        <c-button html-type="submit" :disabled="!field">校验并提交</c-button>
      </c-space>
    </c-form>
    <p role="status">
      Field: {{ field || '-' }}; submissions: {{ submissions }}; result:
      {{ result }}
    </p>
    <pre class="field-model">{{ JSON.stringify(model) }}</pre>
  </section>
</template>
