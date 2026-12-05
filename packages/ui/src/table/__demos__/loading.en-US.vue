<template>
  <c-space direction="column" style="width: 100%">
    <c-space
      ><c-switch v-model="loading" edit-mode="direct" /><span>Manually control loading in both tables.</span></c-space
    >
    <c-table :columns="columns" :data="data" :loading="loading" :pagination="false" />
    <c-table :loading="loading" :pagination="false">
      <thead>
        <tr>
          <th>Native slot</th>
          <th>Keep edits</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Toggle loading without recreating rows.</td>
          <td><c-input v-model="draft" edit-mode="direct" aria-label="Table draft" /></td>
        </tr>
      </tbody>
    </c-table>
    <small
      >loading Loading is controlled by application state. Type a draft and toggle loading to see it retained.</small
    >
  </c-space>
</template>
<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
const draft = ref('Editable draft')
const columns = [{ title: 'Data mode', dataIndex: 'name' }]
const data = [{ key: 'row', name: 'uses the same value as the native slot loading Contract' }]
</script>
