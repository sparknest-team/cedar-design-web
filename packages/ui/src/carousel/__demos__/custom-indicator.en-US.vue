<template>
  <c-carousel :style="{ width: '600px', height: '240px' }">
    <c-carousel-item
      ><img src="/cat.jpg" style="width: 100%; height: 100%; object-fit: cover; pointer-events: none"
    /></c-carousel-item>
    <c-carousel-item
      ><img src="/cat2.jpg" style="width: 100%; height: 100%; object-fit: cover; pointer-events: none"
    /></c-carousel-item>
    <c-carousel-item
      ><img src="/cat3.jpg" style="width: 100%; height: 100%; object-fit: cover; pointer-events: none"
    /></c-carousel-item>
    <template #indicator="{ index, length, to }">
      <div style="position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%); display: flex; gap: 4px">
        <c-button
          v-for="(n, i) in length"
          :key="i"
          size="xs"
          shape="circle"
          :variant="i === index ? 'default' : 'tonal'"
          :status="i === index ? 'primary' : 'default'"
          :aria-label="`Go to page ${n} page`"
          @click="to(i)"
          >{{ n }}</c-button
        >
      </div>
    </template>
  </c-carousel>
</template>
