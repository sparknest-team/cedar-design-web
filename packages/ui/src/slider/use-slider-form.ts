import { computed } from 'vue'
import { useFormItem } from '../_hooks/use-form-item'
import type { SliderProps } from './props'

export function useSliderForm(props: SliderProps) {
  return useFormItem({
    status: computed(() => props.status),
    disabled: computed(() => props.disabled),
    readonly: computed(() => props.readonly),
  })
}
