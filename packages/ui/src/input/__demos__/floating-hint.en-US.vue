<template>
  <c-space direction="column" style="width: 100%">
    <c-input v-model="name" hint placeholder="Name" clearable />
    <c-input v-model="email" hint variant="standard" placeholder="Email" />
    <c-input v-model="phone" hint placeholder="Phone with prefix" clearable><template #prefix>+86</template></c-input>
  </c-space>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const phone = ref('')
</script>
