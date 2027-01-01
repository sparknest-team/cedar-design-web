<script setup>
import { ref } from 'vue'

const current = ref(0)
const playing = ref(true)
const changes = ref(0)
const sources = ['/cat.jpg', '/cat2.jpg', '/cat3.jpg']
</script>

<template>
  <section class="carousel-autoplay-demo">
    <c-checkbox v-model="playing"> Autoplay</c-checkbox>
    <p role="status">Current page: {{ current + 1 }}; Changes: {{ changes }}</p>
    <c-carousel
      v-model="current"
      height="180px"
      :auto-play="playing ? 2000 : false"
      @focusin="playing = false"
      @change="changes += 1"
    >
      <c-carousel-item v-for="(source, index) in sources" :key="source">
        <img class="carousel-autoplay-demo__image" :src="source" :alt="'Demo image ' + (index + 1)" />
      </c-carousel-item>
    </c-carousel>
  </section>
</template>

<style scoped>
.carousel-autoplay-demo__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}
</style>
