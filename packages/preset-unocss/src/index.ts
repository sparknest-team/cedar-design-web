import { presetUno, type Preset, type Rule } from 'unocss'

export interface PresetCedarOptions {
  breakpoints?:
    | boolean
    | {
        sm?: string | number
        md?: string | number
        lg?: string | number
        xl?: string | number
      }
  fontSize?: boolean | PresetCedarFontSize
  colors?: boolean | PresetCedarColors
}

export interface PresetCedarFontSize {
  xs?: string
  sm?: string
  md?: string
  lg?: string
}

export interface PresetCedarColors {
  body?: string
  primary?: string
  info?: string
  warning?: string
  danger?: string
  success?: string
  disabled?: string
  accent?: string
  surface?: string
  'surface-raised'?: string
  'surface-muted'?: string
  content?: string
  'content-secondary'?: string
  border?: string
}

function getSpacing() {
  return Object.fromEntries(Array.from({ length: 201 }, (_, value) => [String(value), `${value}px`]))
}

function getBreakpoints(options: PresetCedarOptions = {}) {
  const { breakpoints = true } = options

  if (!breakpoints) return

  const defaults = { sm: '768px', md: '992px', lg: '1200px', xl: '1920px' }
  return breakpoints === true ? defaults : { ...defaults, ...breakpoints }
}

function getFontSize(options: PresetCedarOptions = {}) {
  const { fontSize = true } = options

  if (!fontSize) return

  const defaults: PresetCedarFontSize = {
    xs: 'var(--c-font-size-xs)',
    sm: 'var(--c-font-size-sm)',
    md: 'var(--c-font-size-md)',
    lg: 'var(--c-font-size-lg)',
  }

  return fontSize === true ? defaults : { ...defaults, ...fontSize }
}

function getColors(options: PresetCedarOptions = {}) {
  const { colors = true } = options

  if (!colors) return

  const defaults: Omit<PresetCedarColors, 'body' | 'disabled'> = {
    primary: 'var(--c-sys-color-action-primary)',
    info: 'var(--c-sys-color-status-info)',
    warning: 'var(--c-sys-color-status-warning)',
    danger: 'var(--c-sys-color-status-danger)',
    success: 'var(--c-sys-color-status-success)',
    accent: 'var(--c-sys-color-accent)',
    surface: 'var(--c-sys-color-surface-default)',
    'surface-raised': 'var(--c-sys-color-surface-raised)',
    'surface-muted': 'var(--c-sys-color-surface-muted)',
    content: 'var(--c-sys-color-content-primary)',
    'content-secondary': 'var(--c-sys-color-content-secondary)',
    border: 'var(--c-sys-color-border-default)',
  }

  if (colors === true) return defaults

  const { body: _body, disabled: _disabled, ...customColors } = colors
  return { ...defaults, ...customColors }
}

function getDisabled(options: PresetCedarOptions = {}) {
  const { colors = true } = options
  if (!colors) return
  return colors === true
    ? 'var(--c-sys-color-surface-disabled)'
    : (colors.disabled ?? 'var(--c-sys-color-surface-disabled)')
}

function getBody(options: PresetCedarOptions = {}) {
  const { colors = true } = options
  if (!colors) return
  return colors === true ? 'var(--c-sys-color-surface-page)' : (colors.body ?? 'var(--c-sys-color-surface-page)')
}

export function presetCedar(options: PresetCedarOptions = {}): Preset[] {
  const body = getBody(options)
  const disabled = getDisabled(options)
  const rules: Rule[] = []

  if (body) rules.push(['c-bg-body', { 'background-color': body }])
  if (disabled) {
    rules.push(['c-bg-disabled', { 'background-color': disabled }])
    rules.push(['c-text-disabled', { color: disabled }])
  }

  return [
    presetUno({ prefix: 'c-' }),
    {
      name: '@cedar-design/preset-unocss-vue',
      blocklist: [/^(?:[\w-]+:)*c-shadow(?:-.+)?$/],
      theme: {
        colors: getColors(options),
        fontSize: getFontSize(options),
        breakpoints: getBreakpoints(options),
        spacing: getSpacing(),
        borderRadius: {
          sm: 'var(--c-sys-radius-sm)',
          md: 'var(--c-sys-radius-md)',
          lg: 'var(--c-sys-radius-lg)',
          pill: 'var(--c-sys-radius-pill)',
          control: 'var(--c-sys-control-border-radius)',
          popup: 'var(--c-sys-popup-border-radius)',
          card: 'var(--c-sys-surface-card-border-radius)',
        },
      },
      rules,
    },
  ]
}
