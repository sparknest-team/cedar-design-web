<template>
  <c-space direction="column" style="width: 100%">
    <c-space>
      <c-button variant="outline" @click="disabled = !disabled">{{
        disabled ? 'Enable combinations' : 'Disable group'
      }}</c-button>
      <c-button variant="outline" @click="readonly = !readonly">{{
        readonly ? 'Allow editing' : 'Read-only group'
      }}</c-button>
    </c-space>
    <c-input-group variant="outline" :disabled="disabled" :readonly="readonly" :hint="false">
      <c-input-group-label>https://</c-input-group-label>
      <c-input v-model="domain" placeholder="Domain" clearable />
      <c-input-group-label>.com</c-input-group-label>
    </c-input-group>
    <c-input-group variant="filled" :disabled="disabled" :readonly="readonly" :hint="false">
      <c-input v-model="first" placeholder="Inherit group state" clearable />
      <c-input default-value="Edit independently" :disabled="false" :readonly="false" clearable />
    </c-input-group>
    <c-input-group size="lg" variant="outline" :disabled="disabled" :readonly="readonly" :hint="false">
      <c-input-group-label>Password</c-input-group-label>
      <c-input-password
        v-model="password"
        placeholder="Password visibility toggle inherits the disabled state."
        clearable
      />
    </c-input-group>
  </c-space>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const disabled = ref(false)
const readonly = ref(false)
const domain = ref('example')
const first = ref('Inherited state')
const password = ref('CedarMaple')
</script>
