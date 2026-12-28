export interface PresetCedarOptions {
  tailwindVersion?: 3 | 4
  screens?: boolean | PresetCedarScreens
  fontSize?: boolean | PresetCedarFontSize
  colors?: boolean | PresetCedarColors
}

export interface PresetCedarScreens {
  sm?: string | number
  md?: string | number
  lg?: string | number
  xl?: string | number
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

function getScreens(options: PresetCedarOptions = {}) {
  const { screens = true } = options

  if (!screens) {
    return
  }

  const defaultScreens: PresetCedarScreens = {
    sm: '768px',
    md: '992px',
    lg: '1200px',
    xl: '1920px',
  }

  if (screens === true) {
    return defaultScreens
  }

  return {
    ...defaultScreens,
    ...screens,
  }
}

function getFontSize(options: PresetCedarOptions = {}) {
  const { fontSize = true } = options

  if (!fontSize) {
    return
  }

  const defaultFontSize: PresetCedarFontSize = {
    xs: 'var(--c-font-size-xs)',
    sm: 'var(--c-font-size-sm)',
    md: 'var(--c-font-size-md)',
    lg: 'var(--c-font-size-lg)',
  }

  if (fontSize === true) {
    return defaultFontSize
  }

  return {
    ...defaultFontSize,
    ...fontSize,
  }
}

function getColors(options: PresetCedarOptions = {}) {
  const { colors = true } = options

  if (!colors) {
    return
  }

  const defaultColors: Omit<PresetCedarColors, 'body' | 'disabled'> = {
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

  if (colors === true) {
    return defaultColors
  }

  const { body: _body, disabled: _disabled, ...customColors } = colors
  return { ...defaultColors, ...customColors }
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

export function presetCedar(options: PresetCedarOptions = {}) {
  const body = getBody(options)
  const disabled = getDisabled(options)

  return {
    prefix: options.tailwindVersion === 4 ? 'c' : 'c-',
    theme: {
      extend: {
        colors: getColors(options),
        backgroundColor: body || disabled ? { body, disabled } : undefined,
        textColor: disabled ? { disabled } : undefined,
        screens: getScreens(options),
        fontSize: getFontSize(options),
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
    },
  }
}
