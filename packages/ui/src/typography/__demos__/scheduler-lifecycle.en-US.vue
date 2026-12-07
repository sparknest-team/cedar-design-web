<script setup lang="ts">
import { ref } from 'vue'
import { TypographyText } from '@cedar-design/ui-vue/typography'

const active = ref(true)
const mounted = ref(true)
const copies = ref(0)
</script>

<template>
  <div>
    <c-button html-type="button" @click="active = !active">Toggle KeepAlive</c-button>
    <c-button html-type="button" @click="mounted = !mounted">Unmount／Mount</c-button>
    <p>
      Duplicate notification: {{ copies }}.After copying repeatedly, wait 3 seconds, or deactivate and reactivate after
      copying.
    </p>
    <KeepAlive v-if="mounted">
      <TypographyText v-if="active" copyable :ellipsis="{ rows: 1, expandable: true }" @copy="copies++">
        Typography Copy repeatedly to see only the latest feedback. Deactivating or unmounting cancels pending work.
      </TypographyText>
    </KeepAlive>
  </div>
</template>
