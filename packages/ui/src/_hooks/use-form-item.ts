import { computed, inject, Ref, toRef, type ComputedRef } from 'vue'
import { ComponentSize, SemanticStatus } from '../_utils/constant'
import { resolveFormControlState } from '../_utils/form-control-context'
import { formInjectionKey, FormItemContext, formItemInjectionKey } from '../form/context'

export interface FormItemResolvedState {
  formItemCtx: FormItemContext
  mergedSize: ComputedRef<ComponentSize | undefined>
  mergedStatus: ComputedRef<SemanticStatus | undefined>
  mergedDisabled: ComputedRef<boolean>
  mergedReadonly: ComputedRef<boolean>
  mergedError: ComputedRef<boolean>
  feedback: Ref<FormItemContext['feedback']>
  eventHandlers: Ref<FormItemContext['eventHandlers']>
}

export const useFormItem = ({
  size,
  status,
  disabled,
  readonly,
  error,
  uninject,
}: {
  size?: Ref<ComponentSize | undefined>
  status?: Ref<SemanticStatus | undefined>
  disabled?: Ref<boolean | undefined>
  readonly?: Ref<boolean | undefined>
  error?: Ref<boolean | undefined>
  // private
  uninject?: boolean
} = {}): FormItemResolvedState => {
  const formItemCtx = (!uninject ? inject(formItemInjectionKey, undefined) : undefined) ?? ({} as FormItemContext)

  const form = !uninject ? inject(formInjectionKey, undefined) : undefined

  const mergedSize = computed(() => resolveFormControlState(size?.value, formItemCtx.size, form?.size, undefined))

  const mergedStatus = computed(() => resolveFormControlState(status?.value, formItemCtx.status, undefined, undefined))

  const mergedDisabled = computed(() =>
    resolveFormControlState(disabled?.value, formItemCtx.disabled, form?.disabled, false),
  )

  const mergedReadonly = computed(() =>
    resolveFormControlState(readonly?.value, formItemCtx.readonly, form?.readonly, false),
  )

  const mergedError = computed(() => resolveFormControlState(error?.value, formItemCtx.error, undefined, false))

  const feedback: Ref<FormItemContext['feedback']> = toRef(formItemCtx, 'feedback')
  const eventHandlers: Ref<FormItemContext['eventHandlers']> = toRef(formItemCtx, 'eventHandlers')

  return {
    formItemCtx,
    mergedSize,
    mergedStatus,
    mergedDisabled,
    mergedReadonly,
    mergedError,
    feedback,
    eventHandlers,
  }
}
