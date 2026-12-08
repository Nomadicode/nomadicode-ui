import { renderWebCss, type NeutralBase, type ThemeConfig } from "@nomadicode/ui-tokens"

import baseTheme from "../theme.json"

export type ColorSchemeChoice = "light" | "dark" | "system"

export interface ThemeGlobals {
	colorScheme?: ColorSchemeChoice
	primary?: string
	neutral?: NeutralBase
	radius?: string
}

export const DEFAULT_THEME = baseTheme as unknown as ThemeConfig

/** Theme built from the toolbar; unset globals keep the defaults in theme.json. */
export function themeFromGlobals(globals: ThemeGlobals): ThemeConfig {
	return {
		...DEFAULT_THEME,
		colors: {
			...DEFAULT_THEME.colors,
			...(globals.primary && { primary: globals.primary }),
			...(globals.neutral && { neutral: globals.neutral }),
		},
		...(globals.radius !== undefined && { radius: Number(globals.radius) }),
	}
}

/** The class <html> needs: none for system, so the prefers-color-scheme block applies. */
export function colorSchemeClass(
	scheme: ColorSchemeChoice | undefined
): "light" | "dark" | undefined {
	return scheme === "light" || scheme === "dark" ? scheme : undefined
}

const ORDER_ATTRIBUTE = "data-nomadicode-theme-order"

/**
 * Writes the theme into a `<style>` kept in `order` among theme styles (higher wins), so a story's own theme stays
 * above the toolbar's whichever effect runs first. Browsers ignore the Tailwind-only at-rules and apply the variables.
 */
export function applyTheme(theme: ThemeConfig, styleId: string, order = 0, doc: Document = document) {
	let style = doc.getElementById(styleId)
	if (!style) {
		style = doc.createElement("style")
		style.id = styleId
		style.setAttribute(ORDER_ATTRIBUTE, String(order))
		const above = [...doc.head.querySelectorAll(`style[${ORDER_ATTRIBUTE}]`)].find(
			(existing) => Number(existing.getAttribute(ORDER_ATTRIBUTE)) > order
		)
		doc.head.insertBefore(style, above ?? null)
	}
	style.textContent = renderWebCss(theme)
}

export function removeTheme(styleId: string, doc: Document = document) {
	doc.getElementById(styleId)?.remove()
}

export function applyColorScheme(scheme: ColorSchemeChoice | undefined, doc: Document = document) {
	const root = doc.documentElement
	root.classList.remove("light", "dark")
	const className = colorSchemeClass(scheme)
	if (className) root.classList.add(className)
}
