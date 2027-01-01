<script setup>
import { onBeforeUnmount, onDeactivated, ref, shallowRef } from 'vue'
import { useUploader } from '@cedar-design/ui-vue'

const files = ref([])
const tokens = shallowRef([])
const payloads = shallowRef([])
const transports = ref(0)
const successes = ref(0)
const errors = ref(0)
const response = ref(null)
let sequence = 0

function wait(queue, file) {
  return new Promise((resolve, reject) => {
    queue.value = [...queue.value, { file, resolve, reject }]
  })
}
function finish(queue, kind) {
  const jobs = queue.value
  queue.value = []
  jobs.forEach((job) => job.resolve(kind === 'token' ? { uploadToken: job.file.name } : { auditMarker: 'audit-local' }))
}
const uploader = useUploader({
  modelValue: () => files.value,
  onUpdateModelValue: (value) => {
    files.value = value
  },
  request:
    () =>
    async (file, { signal }) => {
      const [tokenInfo, payloadInfo] = await Promise.all([wait(tokens, file), wait(payloads, file)])
      if (signal.aborted) {
        throw signal.reason ?? new DOMException('Aborted', 'AbortError')
      }
      transports.value++
      return { local: true, ...tokenInfo, ...payloadInfo }
    },
  autoUpload: () => false,
  resolveType: () => 'file',
  onSuccess: (file) => {
    successes.value++
    response.value = file.response
  },
  onError: () => {
    errors.value++
  },
})
function add() {
  return uploader.addFiles([
    new File(['Synthetic upload audit only.'], `metadata-${++sequence}.txt`, {
      type: 'text/plain',
    }),
  ])
}
function cleanup() {
  uploader.abort()
  finish(tokens, 'token')
  finish(payloads, 'payload')
}
function finishToken() {
  finish(tokens, 'token')
}
function finishPayload() {
  finish(payloads, 'payload')
}
function rejectToken() {
  rejectPending(tokens, 'token')
}
function rejectPayload() {
  rejectPending(payloads, 'payload')
}
function rejectPending(queue, kind) {
  const jobs = queue.value
  queue.value = []
  jobs.forEach((job) => job.reject(new Error(`Synthetic ${kind} rejection`)))
}
function reset() {
  cleanup()
  uploader.reset()
  transports.value = 0
  successes.value = 0
  errors.value = 0
  response.value = null
}
onBeforeUnmount(cleanup)
onDeactivated(cleanup)
</script>
<template>
  <section class="metadata-upload-demo">
    <p>托管 Promise 请求；先异步获取上传凭证与附加元数据，任一阶段均可由 AbortSignal 取消，不访问网络。</p>
    <c-space wrap>
      <c-button :disabled="files.length > 0" @click="add">加入合成文件</c-button>
      <c-button
        :disabled="!files.some((file) => ['ready', 'error', 'canceled'].includes(file.status))"
        @click="uploader.submit()"
        >提交元数据请求</c-button
      >
      <c-button :disabled="!files.some((file) => file.status === 'uploading')" @click="uploader.abort()"
        >取消元数据请求</c-button
      >
      <c-button :disabled="!tokens.length" @click="finishToken">返回凭证</c-button>
      <c-button :disabled="!payloads.length" @click="finishPayload">返回元数据</c-button>
      <c-button :disabled="!tokens.length" @click="rejectToken">拒绝凭证</c-button>
      <c-button :disabled="!payloads.length" @click="rejectPayload">拒绝元数据</c-button>
      <c-button @click="reset">重置元数据示例</c-button>
    </c-space>
    <c-upload v-model="files" :show-upload-button="false" :show-retry-button="false" :preview="false" />
    <p role="status">
      凭证等待：{{ tokens.length }}；元数据等待：{{ payloads.length }}；传输：{{ transports }}；成功：{{
        successes
      }}；错误：{{ errors }}
    </p>
    <p>模型：{{ files.map((file) => file.name + ': ' + file.status).join(', ') || '空' }}</p>
    <pre>{{ response }}</pre>
  </section>
</template>
