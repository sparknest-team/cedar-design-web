<script setup>
import { onBeforeUnmount, onDeactivated, ref, shallowRef } from 'vue'
import { useUploader } from '@cedar-design/ui-vue'

const files = ref([])
const jobs = shallowRef([])
const requests = ref(0)
const aborts = ref(0)
const accepted = ref(0)
let sequence = 0
let generation = 0
const uploader = useUploader({
  modelValue: () => files.value,
  onUpdateModelValue: (value) => {
    files.value = value
  },
  resolveType: () => 'file',
  autoUpload: () => false,
  request:
    () =>
    (_file, { signal }) => {
      const current = generation
      requests.value++
      return new Promise((resolve) => {
        if (signal.aborted) {
          if (current === generation) aborts.value++
        } else {
          signal.addEventListener(
            'abort',
            () => {
              if (current === generation) aborts.value++
            },
            { once: true },
          )
        }
        jobs.value = [...jobs.value, { resolve: () => resolve({ local: true }) }]
      })
    },
  onSuccess: () => {
    accepted.value++
  },
})
function add() {
  return uploader.addFiles([
    new File(['Local delayed transport; no network.'], `late-${++sequence}.txt`, { type: 'text/plain' }),
  ])
}
function complete() {
  const pending = jobs.value
  jobs.value = []
  pending.forEach((job) => job.resolve())
}
function cleanup() {
  generation++
  uploader.abort()
  complete()
}
function reset() {
  cleanup()
  uploader.reset()
  requests.value = 0
  aborts.value = 0
  accepted.value = 0
}
onBeforeUnmount(cleanup)
onDeactivated(cleanup)
</script>

<template>
  <section class="late-upload-demo">
    <p>异步 Promise 请求延迟返回；先取消触发 AbortSignal，迟到 resolve 不能恢复已取消项。不访问网络。</p>
    <c-space wrap>
      <c-button :disabled="files.length > 0" @click="add">加入本地文件</c-button>
      <c-button
        :disabled="!files.some((file) => ['ready', 'error', 'canceled'].includes(file.status))"
        @click="uploader.submit()"
        >发起模拟请求</c-button
      >
      <c-button :disabled="!files.some((file) => file.status === 'uploading')" @click="uploader.abort()"
        >取消模拟请求</c-button
      >
      <c-button :disabled="!jobs.length" @click="complete">完成所有请求</c-button>
      <c-button @click="reset">重置模拟</c-button>
    </c-space>
    <c-upload v-model="files" :show-upload-button="false" :show-retry-button="false" :preview="false" />
    <p role="status">等待：{{ jobs.length }}；发起：{{ requests }}；abort：{{ aborts }}；有效成功：{{ accepted }}</p>
    <p>模型：{{ files.map((file) => file.name + ': ' + file.status).join(', ') || '空' }}</p>
  </section>
</template>
