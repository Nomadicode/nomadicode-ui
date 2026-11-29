import { computed } from "vue"
import { useColorMode } from "#imports"

export type ColorScheme = "light" | "dark" | "system"
export type ResolvedColorScheme = "light" | "dark"

const COLOR_SCHEMES: readonly ColorScheme[] = ["light", "dark", "system"]

export function isColorScheme(value: unknown): value is ColorScheme {
  return typeof value === "string" && (COLOR_SCHEMES as readonly string[]).includes(value)
}

export function useColorScheme() {
  const colorMode = useColorMode()

  function setColorScheme(value: ColorScheme) {
    colorMode.preference = value
  }

  const colorScheme = computed<ColorScheme>({
    get: () => (isColorScheme(colorMode.preference) ? colorMode.preference : "system"),
    set: setColorScheme,
  })

  const resolvedColorScheme = computed<ResolvedColorScheme>(() =>
    colorMode.value === "dark" ? "dark" : "light",
  )

  return { colorScheme, resolvedColorScheme, setColorScheme }
}
