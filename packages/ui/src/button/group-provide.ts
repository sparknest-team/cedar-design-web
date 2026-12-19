import type { ComputedRef } from 'vue'
import { useChildren } from '@cedar-design/use-vue'
import type { ComponentSize, ControlShape, SemanticStatus } from '../_utils/constant'
import type { ButtonVariant } from './props'

export interface ButtonGroupProvider {
  elevation: ComputedRef<number | boolean>
  status: ComputedRef<SemanticStatus>
  size: ComputedRef<ComponentSize>
  variant: ComputedRef<ButtonVariant>
  shape: ComputedRef<ControlShape>
  color: ComputedRef<string | undefined>
  textColor: ComputedRef<string | undefined>
  disabled: ComputedRef<boolean>
  stacked: ComputedRef<boolean>
  vertical: ComputedRef<boolean>
}

export const BUTTON_GROUP_BIND_BUTTON_KEY = Symbol('BUTTON_GROUP_BIND_BUTTON_KEY')

export function useButtons() {
  const { bindChildren, childProviders, length } = useChildren<ButtonGroupProvider, null>(BUTTON_GROUP_BIND_BUTTON_KEY)

  return {
    length,
    buttons: childProviders,
    bindButtons: bindChildren,
  }
}
