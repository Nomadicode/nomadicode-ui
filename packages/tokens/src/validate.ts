import { parseColor, ThemeError } from "./palette"
import { COLOR_SCHEMES, NEUTRAL_BASES, TOKEN_NAMES, type ThemeConfig } from "./types"

type UnknownRecord = Record<string, unknown>

const ALLOWED_KEYS = {
	root: ["$schema", "colors", "radius", "fonts", "overrides"],
	colors: ["primary", "secondary", "accent", "neutral"],
	fonts: ["sans", "heading", "mono"],
} as const

function isRecord(value: unknown): value is UnknownRecord {
	return typeof value === "object" && value !== null && !Array.isArray(value)
}

function assertKnownKeys(value: UnknownRecord, allowed: readonly string[], path: string) {
	const unknown = Object.keys(value).filter((key) => !allowed.includes(key))
	if (unknown.length) throw new ThemeError(`${path}: unknown key(s) ${unknown.join(", ")}`)
}

function assertColorValue(value: unknown, path: string) {
	if (typeof value === "string") {
		parseColor(value)
		return
	}
	if (isRecord(value) && typeof value.light === "string" && typeof value.dark === "string") {
		assertKnownKeys(value, COLOR_SCHEMES, path)
		parseColor(value.light)
		parseColor(value.dark)
		return
	}
	throw new ThemeError(`${path}: expected a CSS color or { light, dark }`)
}

function assertFontValue(value: unknown, path: string) {
	if (typeof value === "string" && value.trim()) return
	if (
		isRecord(value) &&
		typeof value.web === "string" &&
		(value.native === undefined || typeof value.native === "string")
	) {
		assertKnownKeys(value, ["web", "native"], path)
		return
	}
	throw new ThemeError(`${path}: expected a font family or { web, native? }`)
}

function assertOverrides(value: unknown) {
	if (!isRecord(value)) throw new ThemeError("overrides: expected an object")
	assertKnownKeys(value, COLOR_SCHEMES, "overrides")
	for (const [scheme, tokens] of Object.entries(value)) {
		if (!isRecord(tokens)) throw new ThemeError(`overrides.${scheme}: expected an object`)
		assertKnownKeys(tokens, TOKEN_NAMES, `overrides.${scheme}`)
		for (const [name, color] of Object.entries(tokens)) {
			if (typeof color !== "string")
				throw new ThemeError(`overrides.${scheme}.${name}: expected a CSS color`)
			parseColor(color)
		}
	}
}

/** Validates untrusted input (e.g. a parsed theme.json) and returns it typed. */
export function validateTheme(input: unknown): ThemeConfig {
	if (!isRecord(input)) throw new ThemeError("theme: expected an object")
	assertKnownKeys(input, ALLOWED_KEYS.root, "theme")

	const { colors, radius, fonts, overrides } = input
	if (!isRecord(colors)) throw new ThemeError("colors: required, expected an object")
	assertKnownKeys(colors, ALLOWED_KEYS.colors, "colors")
	if (colors.primary === undefined) throw new ThemeError("colors.primary: required")
	for (const key of ["primary", "secondary", "accent"] as const) {
		if (colors[key] !== undefined) assertColorValue(colors[key], `colors.${key}`)
	}
	if (colors.neutral !== undefined && !NEUTRAL_BASES.includes(colors.neutral as never)) {
		throw new ThemeError(`colors.neutral: expected one of ${NEUTRAL_BASES.join(", ")}`)
	}

	if (radius !== undefined && (typeof radius !== "number" || radius < 0 || radius > 4)) {
		throw new ThemeError("radius: expected a number of rem between 0 and 4")
	}

	if (fonts !== undefined) {
		if (!isRecord(fonts)) throw new ThemeError("fonts: expected an object")
		assertKnownKeys(fonts, ALLOWED_KEYS.fonts, "fonts")
		for (const [key, value] of Object.entries(fonts)) assertFontValue(value, `fonts.${key}`)
	}

	if (overrides !== undefined) assertOverrides(overrides)

	return input as unknown as ThemeConfig
}

export function defineTheme(config: ThemeConfig): ThemeConfig {
	return config
}
