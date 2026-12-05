<script setup lang="ts">
import { ref } from 'vue'
import Anchor, { AnchorLink } from '@cedar-design/ui-vue/anchor'

const active = ref(true)
const mounted = ref(true)
const container = ref<HTMLElement>()
const changes = ref(0)
</script>

<template>
  <div>
    <c-button html-type="button" @click="active = !active">Toggle KeepAlive</c-button>
    <c-button html-type="button" @click="mounted = !mounted">Unmount／Mount</c-button>
    <p>
      Switch links, then deactivate or unmount immediately. Activate and click again to verify that old scrolling does
      not resume.change Notification: {{ changes }}
    </p>
    <KeepAlive v-if="mounted">
      <Anchor v-if="active" :scroll-container="container" :change-hash="false" @change="changes++">
        <AnchorLink href="#anchor-lifecycle-first" title="First section" />
        <AnchorLink href="#anchor-lifecycle-second" title="Second section" />
      </Anchor>
    </KeepAlive>
    <div ref="container" style="height: 180px; overflow: auto">
      <section id="anchor-lifecycle-first" style="min-height: 240px">First section content</section>
      <section id="anchor-lifecycle-second" style="min-height: 240px">Second section content</section>
    </div>
  </div>
</template>
