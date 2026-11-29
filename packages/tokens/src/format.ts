import { clampChroma, converter, type Oklch, type Rgb } from "culori"

import type { FontValue } from "./types"

const toRgb = converter("rgb")
const toHsl = converter("hsl")

function round(value: number, digits: number): number {
	const factor = 10 ** digits
	return Math.round(value * factor) / factor
}

export function formatOklch(color: Oklch): string {
	const channels = `${round(color.l, 3)} ${round(color.c, 3)} ${round(color.h ?? 0, 3)}`
	if (color.alpha === undefined || color.alpha === 1) return `oklch(${channels})`
	return `oklch(${channels} / ${round(color.alpha * 100, 1)}%)`
}

function flattenOver(color: Rgb, backdrop: Rgb): Rgb {
	const alpha = color.alpha ?? 1
	// Rounding drops float noise (e.g. 0.9999999) that HSL turns into bogus saturation at the extremes.
	const clamp = (value: number) => round(Math.min(1, Math.max(0, value)), 6)
	const mix = (channel: "r" | "g" | "b") =>
		clamp(color[channel] * alpha + backdrop[channel] * (1 - alpha))
	return { mode: "rgb", r: mix("r"), g: mix("g"), b: mix("b") }
}

/** NativeWind v4 consumes `H S% L%` channels; alpha is pre-blended onto the backdrop. */
export function formatHslChannels(color: Oklch, backdrop: Oklch): string {
	const rgb = flattenOver(toRgb(clampChroma(color, "oklch", "rgb")), toRgb(backdrop))
	const hsl = toHsl(rgb)
	const saturation = round((hsl.s ?? 0) * 100, 1)
	const hue = saturation === 0 ? 0 : round(hsl.h ?? 0, 1)
	return `${hue} ${saturation}% ${round(hsl.l * 100, 1)}%`
}

export type FontRole = "sans" | "heading" | "mono"
export type Platform = "web" | "native"

const FALLBACK_STACKS: Record<FontRole, string> = {
	sans: "ui-sans-serif, system-ui, sans-serif",
	heading: "ui-sans-serif, system-ui, sans-serif",
	mono: "ui-monospace, SFMono-Regular, Menlo, monospace",
}

export function fontFamilyName(value: FontValue, platform: Platform): string | undefined {
	return typeof value === "string" ? value : value[platform]
}

/** Quotes bare family names; leaves stacks and var() references untouched. */
export function webFontStack(value: FontValue | undefined, role: FontRole): string {
	if (value === undefined) return FALLBACK_STACKS[role]
	const family = fontFamilyName(value, "web")!.trim()
	if (family.includes(",") || family.startsWith("var(")) return family
	return `"${family}", ${FALLBACK_STACKS[role]}`
}
