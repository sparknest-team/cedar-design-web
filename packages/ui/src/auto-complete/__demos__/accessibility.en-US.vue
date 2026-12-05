<template>
  <label :for="inputId">Frontend framework</label>
  <c-auto-complete
    v-model="value"
    :options="options"
    :id="inputId"
    :aria-describedby="helpId"
    style="width: 100%; max-width: 320px"
  />
  <p :id="helpId">Use the arrow keys to browse suggestions., Enter Select, Escape Close.</p>
</template>

<script setup lang="ts">
import { ref, useId } from 'vue'

const inputId = useId()
const helpId = useId()
const value = ref('')
const options = ['Vue', 'React', 'Angular']
</script>
