import { wcagContrast } from "culori"
import { describe, expect, it } from "vitest"

import {
	createPalette,
	deriveDarkVariant,
	findContrastIssues,
	parseColor,
	ThemeError,
} from "./palette"
import { NEUTRAL_BASES } from "./types"

describe("createPalette", () => {
	it.each(NEUTRAL_BASES)("keeps text pairs at WCAG AA for the %s base", (neutral) => {
		expect(findContrastIssues(createPalette({ colors: { primary: "#2563eb", neutral } }))).toEqual(
			[]
		)
	})

	it("reports brand colors that cannot reach AA", () => {
		const issues = findContrastIssues(createPalette({ colors: { primary: "#787878" } }))
		expect(issues.some((issue) => issue.startsWith("light: primary-foreground on primary"))).toBe(
			true
		)
	})

	it("picks dark text on a light brand color", () => {
		const palette = createPalette({ colors: { primary: "#facc15" } })
		expect(palette.light["primary-foreground"].l).toBeLessThan(0.3)
	})

	it("picks white text on a dark brand color", () => {
		const palette = createPalette({ colors: { primary: "#1e3a8a" } })
		expect(palette.light["primary-foreground"].l).toBe(1)
	})

	it("uses explicit dark values verbatim", () => {
		const palette = createPalette({ colors: { primary: { light: "#1e3a8a", dark: "#ff0000" } } })
		expect(palette.dark.primary).toEqual(parseColor("#ff0000"))
	})

	it("ties the focus ring to primary", () => {
		const palette = createPalette({ colors: { primary: "#16a34a" } })
		expect(palette.light.ring).toEqual(palette.light.primary)
		expect(palette.dark.ring).toEqual(palette.dark.primary)
	})

	it("defaults secondary and accent to the neutral surface", () => {
		const palette = createPalette({ colors: { primary: "#2563eb" } })
		expect(palette.light.secondary).toEqual(palette.light.muted)
		expect(palette.light.accent).toEqual(palette.light.muted)
	})

	it("applies overrides last", () => {
		const palette = createPalette({
			colors: { primary: "#2563eb" },
			overrides: { dark: { border: "#333" } },
		})
		expect(palette.dark.border).toEqual(parseColor("#333"))
		expect(palette.light.border).not.toEqual(parseColor("#333"))
	})
})

describe("deriveDarkVariant", () => {
	it("lifts dark colors and keeps the hue", () => {
		const base = parseColor("#1e3a8a")
		const dark = deriveDarkVariant(base)
		expect(dark.l).toBeCloseTo(0.72)
		expect(dark.h).toBeCloseTo(base.h!, 0)
	})

	it("leaves light colors alone", () => {
		const base = parseColor("#facc15")
		expect(deriveDarkVariant(base)).toEqual(base)
	})
})

describe("parseColor", () => {
	it("rejects invalid colors", () => {
		expect(() => parseColor("not-a-color")).toThrow(ThemeError)
	})
})
