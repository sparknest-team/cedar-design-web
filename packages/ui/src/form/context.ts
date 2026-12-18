import { InjectionKey } from 'vue'
import { ComponentSize, SemanticStatus } from '../_utils/constant'
import { Data } from '../_utils/types'
import { FieldData, FieldRule, FormItemEventHandler, ValidatedError, ValidateStatus } from './types'
import type { FormLayoutOptions } from './use-form-item-layout'
import type { FormLabelKey } from './use-form-label-width'

export interface FormContext extends FormLayoutOptions {
  itemDivider?: boolean
  disabled?: boolean
  readonly?: boolean
  model: Data
  size: ComponentSize
  rules?: Record<string, FieldRule | FieldRule[]>
  fields: FormItemInfo[]
  touchedFields: FormItemInfo[]
  invalidateSubmitInputs?: () => void
  addField: (field: FormItemInfo) => void
  removeField: (field: FormItemInfo) => void
  validateField: (
    field: string | string[],
    callback?: (errors: undefined | Record<string, ValidatedError>) => void,
  ) => Promise<undefined | Record<string, ValidatedError>>
  setLabelWidth: (width: number, uid?: FormLabelKey) => void
  removeLabelWidth: (uid?: FormLabelKey) => void
  maxLabelWidth: number
  autoLabelWidth: boolean
  id?: string
}

export interface FormItemContext {
  eventHandlers: FormItemEventHandler
  size: ComponentSize | undefined
  status?: SemanticStatus
  disabled: boolean
  readonly: boolean
  feedback: string | undefined
  hasOuterLabel?: boolean
  updateValidateState: (
    field: string,
    { status, message, explicitSuccess }: { status: ValidateStatus | ''; message: string; explicitSuccess?: boolean },
    owner?: symbol,
  ) => void
}

export interface FormItemInfo {
  field: string
  disabled: boolean
  labelWidth?: number
  validate: () => Promise<any>
  clearValidate: () => void
  resetField: () => void
  setField: (data: FieldData) => void
}

export const formItemInjectionKey: InjectionKey<FormItemContext> = Symbol('CedarFormItemContext')
export const formInjectionKey: InjectionKey<FormContext> = Symbol('CedarFormContext')
