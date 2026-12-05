<template>
  <c-anchor :show-background="false">
    <c-anchor-link href="#basic-usage">Basic usage</c-anchor-link>
    <c-anchor-link href="#affix">Affix</c-anchor-link>
    <c-anchor-link href="#content-and-presentation">
      Content and presentation
      <template #sublist>
        <c-anchor-link href="#show-line">Show line</c-anchor-link>
        <c-anchor-link href="#hash">Update the URL hash</c-anchor-link>
      </template>
    </c-anchor-link>
    <c-anchor-link href="#boundary">Scroll boundary</c-anchor-link>
  </c-anchor>
</template>
