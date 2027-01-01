<script setup lang="ts">
import { ref } from 'vue'
import type { UploadFileItem, UploadProps } from '@cedar-design/ui-vue'

const files = ref<UploadFileItem[]>([])

const request: NonNullable<UploadProps['request']> = async (file, { signal, onProgress }) => {
  onProgress(20)

  const formData = new FormData()
  if (file.file) {
    formData.append('file', file.file, file.name)
  }

  const response = await fetch('/api/mock/upload', {
    method: 'POST',
    body: formData,
    headers: {
      'x-upload-demo': 'cedar-request',
    },
    signal,
  })

  onProgress(70)
  if (!response.ok) {
    throw new Error(`Upload failed with status ${response.status}`)
  }

  const result = (await response.json()) as { url?: string; thumbnailUrl?: string; [key: string]: unknown }
  await new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(resolve, 400)
    signal.addEventListener(
      'abort',
      () => {
        window.clearTimeout(timer)
        reject(signal.reason ?? new DOMException('Aborted', 'AbortError'))
      },
      { once: true },
    )
  })
  onProgress(100)
  return result
}
</script>

<template>
  <c-upload v-model="files" accept="image/*" list-type="picture" multiple :request="request" />
</template>
