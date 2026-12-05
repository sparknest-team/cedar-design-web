<template>
  <div>
    <div class="vertical-row">
      <span>之前</span>
      <c-divider orientation="vertical" />
      <span>中间</span>
      <c-divider orientation="vertical" type="dashed" />
      <span>之后</span>
    </div>
    <div class="vertical-labels">
      <c-divider orientation="vertical" text-align="start" description="起点" />
      <c-divider orientation="vertical" description="居中" />
      <c-divider orientation="vertical" text-align="end" description="终点" />
    </div>
  </div>
</template>

<style scoped>
.vertical-row {
  display: flex;
  align-items: center;
  min-height: 40px;
}
.vertical-labels {
  display: flex;
  height: 160px;
}
</style>
