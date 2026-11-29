"use client"

import { useTheme } from "next-themes"

export const COLOR_SCHEMES = ["light", "dark", "system"] as const

export type ColorScheme = (typeof COLOR_SCHEMES)[number]
export type ResolvedColorScheme = Exclude<ColorScheme, "system">

export function isColorScheme(value: string | undefined): value is ColorScheme {
	return COLOR_SCHEMES.some((scheme) => scheme === value)
}

export function useColorScheme(): {
	colorScheme: ColorScheme
	resolvedColorScheme: ResolvedColorScheme
	setColorScheme: (colorScheme: ColorScheme) => void
} {
	const { theme, resolvedTheme, setTheme } = useTheme()

	return {
		colorScheme: isColorScheme(theme) ? theme : "system",
		resolvedColorScheme: resolvedTheme === "dark" ? "dark" : "light",
		setColorScheme: setTheme,
	}
}
