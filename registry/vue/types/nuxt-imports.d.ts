// Typecheck-only stand-in for Nuxt's auto-import module; the registry's color-scheme item runs inside Nuxt.
export interface ColorModeInstance {
  preference: string
  value: string
  unknown: boolean
  forced: boolean
}

export function useColorMode(): ColorModeInstance
