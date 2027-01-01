import type { StyleVars } from '../theme-provider'
import { createBrandDark } from './create-brand-dark'
import defaultDark from './dark'
import fireflyLight from './firefly-light'
import { fromSeed } from './from-seed'

const defaultLight: StyleVars = {
  '--c-color-scheme': 'light',
  '--c-sys-color-surface-page': '#ffffff',
  '--c-sys-color-content-primary': 'var(--c-gray-10)',
  '--c-brand-1': '#e8fffb',
  '--c-brand-2': '#b0f2e9',
  '--c-brand-3': '#7de5db',
  '--c-brand-4': '#4fd8cf',
  '--c-brand-5': '#25cbc5',
  '--c-brand-6': '#00bebe',
  '--c-brand-7': '#009ca2',
  '--c-brand-8': '#007c85',
  '--c-brand-9': '#005e69',
  '--c-brand-10': '#00424d',
  '--c-primary-1': '#e8fffb',
  '--c-primary-2': '#b0f2e9',
  '--c-primary-3': '#7de5db',
  '--c-primary-4': '#4fd8cf',
  '--c-primary-5': '#25cbc5',
  '--c-primary-6': '#00bebe',
  '--c-primary-7': '#009ca2',
  '--c-primary-8': '#007c85',
  '--c-primary-9': '#005e69',
  '--c-primary-10': '#00424d',
}

const Themes = {
  default: { light: defaultLight, dark: defaultDark },
  firefly: { light: fireflyLight, dark: createBrandDark(fireflyLight, 'firefly') },
  fromSeed,
}

export type { StyleVars } from '../theme-provider'
export type {
  FromSeedOptions,
  ThemeBlurPreset,
  ThemeDensityPreset,
  ThemeRadiusPreset,
  ThemeSeed,
  ThemeSeedRecipe,
  ThemeShadowPreset,
} from './from-seed'
export { fromSeed, Themes }
export default Themes
