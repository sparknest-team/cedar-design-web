<template>
  <c-space direction="column" :size="24">
    <c-space align="center" :size="16" wrap>
      <c-avatar hoverable>H</c-avatar>
      <c-avatar hoverable image-url="/cat.jpg" alt="Zoom on hover" />
      <c-avatar hoverable shape="square">square</c-avatar>
    </c-space>
    <c-avatar-group>
      <c-avatar hoverable image-url="/cat.jpg" alt="User one" bordered />
      <c-avatar hoverable image-url="/cat2.jpg" alt="User two" bordered />
      <c-avatar hoverable image-url="/cat.jpg" alt="User three" bordered />
      <c-avatar hoverable bordered>+2</c-avatar>
    </c-avatar-group>
  </c-space>
</template>
