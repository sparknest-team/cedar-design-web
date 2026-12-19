export const VALIDATE_TRIGGERS = ['change', 'input', 'focus', 'blur', 'clear'] as const

export type FormValidateTrigger = (typeof VALIDATE_TRIGGERS)[number]

export function hasValidateTrigger(
  configured: FormValidateTrigger | readonly FormValidateTrigger[] | undefined,
  trigger: FormValidateTrigger,
): boolean {
  if (!configured) {
    return false
  }
  return Array.isArray(configured) ? configured.includes(trigger) : configured === trigger
}
