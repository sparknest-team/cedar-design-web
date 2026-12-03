import { cloneDeep as clone, isEqual as equal } from 'lodash-es'

export function cloneDeep<T>(value: T): T {
  return clone(value)
}

export function isEqual(left: unknown, right: unknown): boolean {
  return equal(left, right)
}
