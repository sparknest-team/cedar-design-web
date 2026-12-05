<script setup>
import { ref } from 'vue'

const accepted = ref('a')
const proposed = ref('')
const readonly = ref(false)
const options = [
  { label: 'Device A', value: 'a' },
  { label: 'Device B', value: 'b' },
]
</script>

<template>
  <c-space direction="column">
    <div>
      <p>Uncontrolled: default-value sets the initial value only</p>
      <c-radio-group :default-value="'a'" :options="options" />
    </div>
    <div>
      <p>Controlled: parent accepts updates {{ accepted }}</p>
      <c-radio-group v-model="accepted" :options="options" :readonly="readonly" />
      <c-button size="sm" @click="readonly = !readonly">{{ readonly ? 'Unlock' : 'Read only' }}</c-button>
    </div>
    <div>
      <p>Parent rejects updates; proposals only {{ proposed }}</p>
      <c-radio-group :model-value="''" :options="options" @update:model-value="proposed = $event" />
    </div>
  </c-space>
</template>
