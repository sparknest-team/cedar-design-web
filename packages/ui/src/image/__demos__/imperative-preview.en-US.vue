<script setup lang="ts">
const images = ['/cat.jpg', '/cat2.jpg']
let handle: { next: () => void; close: () => void } | undefined

function previewSingle() {
  imagePreview(images[0])
}

function previewMultiple() {
  handle = imagePreview({ images, modelValue: 1 })
}

function next() {
  handle?.next()
}

function close() {
  handle?.close()
}
</script>

<template>
  <c-space :size="12" wrap>
    <c-button status="primary" size="sm" @click="previewSingle">Preview one image</c-button>
    <c-button status="primary" size="sm" @click="previewMultiple">Preview multiple images</c-button>
    <c-button size="sm" @click="next">Next image</c-button>
    <c-button size="sm" @click="close">Close</c-button>
  </c-space>
</template>
