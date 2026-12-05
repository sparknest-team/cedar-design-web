<script setup lang="ts">
import { ref } from 'vue'

const value = ref(false)
const choices = ref(['read'])
</script>
<template>
  <div class="checkbox-native-demo">
    <p>
      Press Tab focus, then press Space or Enter to toggle. Disabled items are skipped and read-only items can receive
      focus.
    </p>
    <c-checkbox v-model="value" name="agreement"
      >Accept agreement: {{ value ? 'Accepted' : 'Not accepted' }}</c-checkbox
    >
    <c-checkbox indeterminate aria-label="Partially selected" />
    <c-checkbox :default-value="true" readonly>Readonly checked</c-checkbox>
    <c-checkbox disabled>Disabled</c-checkbox>
    <c-checkbox error>Error state</c-checkbox>
    <c-checkbox-group
      v-model="choices"
      name="permissions"
      aria-label="Permissions"
      :max="2"
      :options="[
        { label: 'Read', value: 'read' },
        { label: 'Edit', value: 'edit' },
        { label: 'Admin', value: 'admin' },
      ]"
    />
    <p>Select up to two items: {{ choices.join(', ') }}</p>
  </div>
</template>
<style scoped>
.checkbox-native-demo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
.checkbox-native-demo p {
  margin: 0;
}
</style>
