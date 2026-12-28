<template>
  <div class="overview">
    <section class="block">
      <div class="label c-content-tertiary">Content (语义文字前景)</div>
      <div class="c-flex c-items-center" style="flex-wrap: wrap; gap: 16px">
        <span class="c-content-primary">c-content-primary</span>
        <span class="c-content-secondary">c-content-secondary</span>
        <span class="c-content-tertiary">c-content-tertiary</span>
        <span class="c-content-decorative">c-content-decorative</span>
      </div>
    </section>

    <section class="c-mt-24 block">
      <div class="label c-content-tertiary">Surface (语义容器表面)</div>
      <div class="c-flex c-items-center" style="flex-wrap: wrap; gap: 8px">
        <div class="swatch c-surface-page c-p-8">c-surface-page</div>
        <div class="swatch c-surface-default c-p-8">c-surface-default</div>
        <div class="swatch c-surface-raised c-p-8">c-surface-raised</div>
        <div class="swatch c-surface-muted c-p-8">c-surface-muted</div>
      </div>
    </section>

    <section class="c-mt-24 block">
      <div class="label c-content-tertiary">Spacing (UnoCSS / Tailwind Preset)</div>
      <div class="spacing-stage c-fill-subtle c-p-16">
        <div class="box c-fill-default c-mt-16 c-px-8">
          <div class="inner c-surface-default">c-mt-16 c-px-8</div>
        </div>
        <div class="box c-fill-default c-mx-16 c-py-8">
          <div class="inner c-surface-default">c-mx-16 c-py-8</div>
        </div>
        <div class="box c-fill-strong c-p-24">
          <div class="inner c-surface-default">c-p-24</div>
        </div>
      </div>
    </section>

    <section class="c-mt-24 block">
      <div class="label c-content-tertiary">Flex (UnoCSS / Tailwind Preset)</div>
      <div class="c-flex c-justify-between c-items-center c-fill-subtle c-p-16" style="border-radius: 6px">
        <div class="chip c-surface-muted c-p-8">start</div>
        <div class="chip c-fill-default c-p-8">between</div>
        <div class="chip c-fill-strong c-p-8">end</div>
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup></script>

<style lang="less">
@import '../../color/index.less';
</style>

<style lang="scss" scoped>
.overview {
  font-size: 13px;
}
.label {
  margin-bottom: 8px;
  font-weight: 600;
}
.swatch {
  min-width: 96px;
  text-align: center;
  border-radius: 4px;
  border: 1px solid var(--c-sys-color-border-default);
}
.spacing-stage {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 12px;
  border-radius: 6px;
}
.box {
  display: inline-block;
  border-radius: 4px;
}
.inner {
  min-width: 96px;
  padding: 0 8px;
  text-align: center;
  line-height: 32px;
  border-radius: 2px;
}
.chip {
  min-width: 64px;
  text-align: center;
  border-radius: 4px;
}
/* Equivalent preview rules when docs site runs without UnoCSS plugin */
.c-flex {
  display: flex;
}
.c-items-center {
  align-items: center;
}
.c-justify-between {
  justify-content: space-between;
}
.c-mt-16 {
  margin-top: 16px;
}
.c-mt-24 {
  margin-top: 24px;
}
.c-mx-16 {
  margin-inline: 16px;
}
.c-p-8 {
  padding: 8px;
}
.c-p-16 {
  padding: 16px;
}
.c-p-24 {
  padding: 24px;
}
.c-px-8 {
  padding-inline: 8px;
}
.c-py-8 {
  padding-block: 8px;
}
</style>
