<template>
  <div class="overview">
    <section class="block">
      <div class="label c-content-tertiary">Color text</div>
      <div class="row c-flex c-items-center">
        <span class="c-content-primary c-mr-16">c-content-primary</span>
        <span class="c-content-secondary c-mr-16">c-content-secondary</span>
        <span class="c-content-tertiary c-mr-16">c-content-tertiary</span>
        <span class="c-content-decorative">c-content-decorative</span>
      </div>
    </section>

    <section class="c-mt-24 block">
      <div class="label c-content-tertiary">Background</div>
      <div class="row c-flex c-items-center">
        <div class="swatch c-surface-default border-box c-p-8 c-mr-8">c-surface-default</div>
        <div class="swatch c-surface-page c-p-8 c-mr-8">c-surface-page</div>
        <div class="swatch c-surface-raised c-p-8">c-surface-raised</div>
      </div>
    </section>

    <section class="c-mt-24 block">
      <div class="label c-content-tertiary">Spacing</div>
      <div class="spacing-stage c-fill-subtle c-p-16">
        <div class="box c-fill-subtle c-mt-16 c-px-8">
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
      <div class="label c-content-tertiary">Flex</div>
      <div class="c-flex c-justify-between c-items-center c-fill-subtle c-p-16">
        <div class="chip c-surface-muted c-p-8">start</div>
        <div class="chip c-fill-subtle c-p-8">between</div>
        <div class="chip c-fill-default c-p-8">end</div>
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup></script>

<style lang="scss" scoped>
.overview {
  font-size: 13px;
}

.label {
  margin-bottom: 8px;
}

.swatch {
  min-width: 72px;
  text-align: center;
  border: 1px solid var(--c-sys-color-border-default);
}

.border-box {
  border: 1px solid var(--c-sys-color-border-default);
}

.spacing-stage {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.box {
  display: inline-block;
}

.inner {
  min-width: 88px;
  text-align: center;
  line-height: 32px;
}

.chip {
  min-width: 64px;
  text-align: center;
}
</style>
