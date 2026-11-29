"use client"

import * as React from "react"
import { ThemeProvider } from "next-themes"

import type { ColorScheme } from "@/hooks/use-color-scheme"

function ColorSchemeProvider({
	children,
	defaultColorScheme = "system",
	storageKey,
	nonce,
}: {
	children: React.ReactNode
	defaultColorScheme?: ColorScheme
	storageKey?: string
	nonce?: string
}) {
	return (
		<ThemeProvider
			attribute="class"
			enableSystem
			disableTransitionOnChange
			defaultTheme={defaultColorScheme}
			storageKey={storageKey}
			nonce={nonce}
		>
			{children}
		</ThemeProvider>
	)
}

export { ColorSchemeProvider }
