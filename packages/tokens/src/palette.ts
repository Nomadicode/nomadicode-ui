import { clampChroma, converter, parse, wcagContrast, type Oklch } from "culori"

import { NEUTRAL_SCALES, type Lch } from "./neutrals"
import type { ColorScheme, ColorValue, ThemeConfig, TokenName } from "./types"

export type Palette = Record<ColorScheme, Record<TokenName, Oklch>>

export class ThemeError extends Error {
	override name = "ThemeError"
}

const toOklch = converter("oklch")

const MIN_DARK_LIGHTNESS = 0.72
const WHITE = oklch([1, 0, 0])
const NEAR_WHITE = oklch([0.985, 0, 0])

const STATUS: Record<"destructive" | "success" | "warning", Record<ColorScheme, Lch>> = {
	destructive: { light: [0.577, 0.245, 27.325], dark: [0.704, 0.191, 22.216] },
	success: { light: [0.52, 0.12, 165], dark: [0.75, 0.15, 165] },
	warning: { light: [0.666, 0.179, 58.318], dark: [0.828, 0.189, 84.429] },
}

function oklch([l, c, h]: Lch, alpha?: number): Oklch {
	return alpha === undefined ? { mode: "oklch", l, c, h } : { mode: "oklch", l, c, h, alpha }
}

export function parseColor(value: string): Oklch {
	const parsed = parse(value)
	if (!parsed) throw new ThemeError(`"${value}" is not a valid CSS color`)
	return toOklch(parsed)
}

/** Lifts dark colors so brand colors stay legible on dark backgrounds. */
export function deriveDarkVariant(color: Oklch): Oklch {
	if (color.l >= MIN_DARK_LIGHTNESS) return color
	return clampChroma({ ...color, l: MIN_DARK_LIGHTNESS }, "oklch", "rgb") as Oklch
}

export function pickForeground(background: Oklch, candidates: readonly Oklch[]): Oklch {
	let best = candidates[0]!
	for (const candidate of candidates) {
		if (wcagContrast(background, candidate) > wcagContrast(background, best)) best = candidate
	}
	return best
}

function resolveColor(value: ColorValue, scheme: ColorScheme): Oklch {
	if (typeof value !== "string") return parseColor(value[scheme])
	const color = parseColor(value)
	return scheme === "dark" ? deriveDarkVariant(color) : color
}

function brandPair(background: Oklch, textCandidates: readonly Oklch[]): [Oklch, Oklch] {
	return [background, pickForeground(background, textCandidates)]
}

function surfacePair(
	value: ColorValue | undefined,
	scheme: ColorScheme,
	subtle: Oklch,
	subtleForeground: Oklch,
	textCandidates: readonly Oklch[]
): [Oklch, Oklch] {
	if (value === undefined) return [subtle, subtleForeground]
	return brandPair(resolveColor(value, scheme), textCandidates)
}

function buildScheme(config: ThemeConfig, scheme: ColorScheme): Record<TokenName, Oklch> {
	const neutral = NEUTRAL_SCALES[config.colors.neutral ?? "neutral"]
	const isDark = scheme === "dark"

	const ink = oklch(neutral.foreground)
	const background = isDark ? ink : WHITE
	const foreground = isDark ? NEAR_WHITE : ink
	const surface = isDark ? oklch(neutral.darkCard) : WHITE
	const subtle = isDark ? oklch(neutral.darkSubtle) : oklch(neutral.subtle)
	const subtleForeground = isDark
		? NEAR_WHITE
		: oklch([0.205, neutral.foreground[1], neutral.foreground[2]])
	const textCandidates = [ink, WHITE]

	const [primary, primaryForeground] = brandPair(
		resolveColor(config.colors.primary, scheme),
		textCandidates
	)
	const [secondary, secondaryForeground] = surfacePair(
		config.colors.secondary,
		scheme,
		subtle,
		subtleForeground,
		textCandidates
	)
	const [accent, accentForeground] = surfacePair(
		config.colors.accent,
		scheme,
		subtle,
		subtleForeground,
		textCandidates
	)
	const [destructive, destructiveForeground] = brandPair(
		oklch(STATUS.destructive[scheme]),
		textCandidates
	)
	const [success, successForeground] = brandPair(oklch(STATUS.success[scheme]), textCandidates)
	const [warning, warningForeground] = brandPair(oklch(STATUS.warning[scheme]), textCandidates)

	const tokens: Record<TokenName, Oklch> = {
		background,
		foreground,
		card: surface,
		"card-foreground": foreground,
		popover: surface,
		"popover-foreground": foreground,
		primary,
		"primary-foreground": primaryForeground,
		secondary,
		"secondary-foreground": secondaryForeground,
		muted: subtle,
		"muted-foreground": oklch(isDark ? neutral.darkMutedForeground : neutral.mutedForeground),
		accent,
		"accent-foreground": accentForeground,
		destructive,
		"destructive-foreground": destructiveForeground,
		success,
		"success-foreground": successForeground,
		warning,
		"warning-foreground": warningForeground,
		border: isDark ? oklch([1, 0, 0], 0.1) : oklch(neutral.border),
		input: isDark ? oklch([1, 0, 0], 0.15) : oklch(neutral.border),
		ring: primary,
	}

	for (const [name, value] of Object.entries(config.overrides?.[scheme] ?? {})) {
		if (value !== undefined) tokens[name as TokenName] = parseColor(value)
	}
	return tokens
}

export function createPalette(config: ThemeConfig): Palette {
	return { light: buildScheme(config, "light"), dark: buildScheme(config, "dark") }
}

export const TEXT_PAIRS: readonly (readonly [background: TokenName, foreground: TokenName])[] = [
	["background", "foreground"],
	["card", "card-foreground"],
	["popover", "popover-foreground"],
	["muted", "muted-foreground"],
	["primary", "primary-foreground"],
	["secondary", "secondary-foreground"],
	["accent", "accent-foreground"],
	["destructive", "destructive-foreground"],
	["success", "success-foreground"],
	["warning", "warning-foreground"],
]

const WCAG_AA_TEXT = 4.5

/** Text pairs below WCAG AA, e.g. a mid-lightness brand color neither black nor white text can clear. */
export function findContrastIssues(palette: Palette): string[] {
	const issues: string[] = []
	for (const scheme of ["light", "dark"] as const) {
		for (const [background, foreground] of TEXT_PAIRS) {
			const ratio = wcagContrast(palette[scheme][background], palette[scheme][foreground])
			if (ratio < WCAG_AA_TEXT)
				issues.push(
					`${scheme}: ${foreground} on ${background} is ${ratio.toFixed(2)}:1 (AA needs 4.5:1)`
				)
		}
	}
	return issues
}
