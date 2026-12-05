<script setup lang="ts">
import { ref } from 'vue'

const lastAction = ref('No action yet')
const record = (label: string) => {
  lastAction.value = `Selected ${label}`
}
</script>

<template>
  <c-space direction="column">
    <div>Plain text: show path only</div>
    <c-breadcrumb>
      <c-breadcrumb-item>Home</c-breadcrumb-item>
      <c-breadcrumb-item>Channel</c-breadcrumb-item>
      <c-breadcrumb-item>News</c-breadcrumb-item>
    </c-breadcrumb>
    <div>Link: hover or focus for feedback</div>
    <c-breadcrumb>
      <c-breadcrumb-item href="#/home" @click.prevent="record('Home')">Home</c-breadcrumb-item>
      <c-breadcrumb-item href="#/channel" @click.prevent="record('Channel')">Channel</c-breadcrumb-item>
      <c-breadcrumb-item>News</c-breadcrumb-item>
    </c-breadcrumb>
    <div>Actions support Enter / Space</div>
    <c-breadcrumb>
      <c-breadcrumb-item @click="record('Home')">Home</c-breadcrumb-item>
      <c-breadcrumb-item @click="record('Channel')">Channel</c-breadcrumb-item>
      <c-breadcrumb-item>News</c-breadcrumb-item>
    </c-breadcrumb>
    <span role="status">{{ lastAction }}</span>
  </c-space>
</template>
