<template>
  <c-space direction="column" fill size="lg">
    <div>
      <div class="label">Background c-bg-*</div>
      <div class="row">
        <div v-for="item in bgItems" :key="item.cls" class="swatch" :style="item.style">
          <code>{{ item.cls }}</code>
        </div>
      </div>
    </div>
    <div>
      <div class="label">Text c-text-*</div>
      <div class="row text-row">
        <span v-for="item in textItems" :key="item.cls" class="text-chip" :style="item.style">
          {{ item.cls }}
        </span>
      </div>
    </div>
    <div>
      <div class="label">Border c-border-*</div>
      <div class="row">
        <div v-for="item in borderItems" :key="item.cls" class="border-chip" :style="item.style">
          <code>{{ item.cls }}</code>
        </div>
      </div>
    </div>
  </c-space>
</template>

<script lang="ts" setup>
const bgItems = [
  {
    cls: 'c-bg-body',
    style: {
      background: 'var(--c-sys-color-surface-page)',
      color: 'var(--c-sys-color-content-primary)',
    },
  },
  {
    cls: 'c-bg-primary',
    style: { background: 'var(--c-sys-color-action-primary)', color: '#fff' },
  },
  {
    cls: 'c-bg-info',
    style: { background: 'var(--c-sys-color-status-info)', color: '#fff' },
  },
  {
    cls: 'c-bg-success',
    style: { background: 'var(--c-sys-color-status-success)', color: '#fff' },
  },
  {
    cls: 'c-bg-warning',
    style: { background: 'var(--c-sys-color-status-warning)', color: '#fff' },
  },
  {
    cls: 'c-bg-danger',
    style: { background: 'var(--c-sys-color-status-danger)', color: '#fff' },
  },
  {
    cls: 'c-bg-disabled',
    style: {
      background: 'var(--c-sys-color-surface-disabled)',
      color: 'var(--c-sys-color-content-primary)',
    },
  },
]

const textItems = [
  { cls: 'c-text-primary', style: { color: 'var(--c-sys-color-action-primary)' } },
  { cls: 'c-text-info', style: { color: 'var(--c-sys-color-status-info)' } },
  { cls: 'c-text-success', style: { color: 'var(--c-sys-color-status-success)' } },
  { cls: 'c-text-warning', style: { color: 'var(--c-sys-color-status-warning)' } },
  { cls: 'c-text-danger', style: { color: 'var(--c-sys-color-status-danger)' } },
  { cls: 'c-text-disabled', style: { color: 'var(--c-sys-color-content-disabled)' } },
]

const borderItems = [
  { cls: 'c-border-primary', style: { borderColor: 'var(--c-sys-color-action-primary)' } },
  { cls: 'c-border-info', style: { borderColor: 'var(--c-sys-color-status-info)' } },
  { cls: 'c-border-success', style: { borderColor: 'var(--c-sys-color-status-success)' } },
  { cls: 'c-border-warning', style: { borderColor: 'var(--c-sys-color-status-warning)' } },
  { cls: 'c-border-danger', style: { borderColor: 'var(--c-sys-color-status-danger)' } },
]
</script>

<style scoped lang="scss">
.label {
  margin-bottom: 8px;
  color: var(--c-sys-color-content-tertiary);
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.swatch {
  min-width: 110px;
  padding: 10px 12px;
  border-radius: 4px;
  border: 1px solid var(--c-sys-color-border-default);
  font-size: 12px;
  text-align: center;
}

.text-row {
  gap: 16px;
  align-items: center;
}

.text-chip {
  font-size: 14px;
  font-weight: 500;
}

.border-chip {
  min-width: 110px;
  padding: 10px 12px;
  border-width: 2px;
  border-style: solid;
  border-radius: 4px;
  text-align: center;
}
</style>
