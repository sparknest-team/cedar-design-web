import { computed, inject } from 'vue'
import { useFormItem } from '../../_hooks/use-form-item'
import { useSize } from '../../_hooks/use-size'
import { inputGroupKey } from '../../input/context'
import type { TimeFieldProps } from '../field-state'

export function useTimeFieldForm(options: () => TimeFieldProps) {
  const group = inject(inputGroupKey, undefined)
  const form = useFormItem({
    size: computed(() => options().size ?? group?.size.value),
    status: computed(() => options().status ?? group?.status.value),
    disabled: computed(() => options().disabled ?? group?.disabled.value),
    readonly: computed(() => options().readonly ?? group?.readonly.value),
    error: computed(() => options().error),
  })
  return {
    disabled: form.mergedDisabled,
    readonly: form.mergedReadonly,
    error: form.mergedError,
    size: useSize(form.mergedSize).mergedSize,
    status: form.mergedStatus,
    variant: computed(() => options().variant ?? group?.variant.value ?? 'outline'),
    hint: computed(() => !form.formItemCtx.hasOuterLabel && Boolean(options().hint ?? group?.hint.value)),
    feedback: form.feedback,
    events: form.eventHandlers,
  }
}
