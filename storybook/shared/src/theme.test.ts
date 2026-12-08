import { describe, expect, it } from "vitest"

import { colorSchemeClass, DEFAULT_THEME, themeFromGlobals } from "./theme"

describe("themeFromGlobals", () => {
	it("keeps the defaults when no globals are set", () => {
		expect(themeFromGlobals({})).toEqual(DEFAULT_THEME)
	})

	it("overrides primary, neutral and radius from the toolbar", () => {
		const theme = themeFromGlobals({ primary: "#7c3aed", neutral: "slate", radius: "0" })
		expect(theme.colors).toMatchObject({ primary: "#7c3aed", neutral: "slate" })
		expect(theme.radius).toBe(0)
		expect(theme.fonts).toEqual(DEFAULT_THEME.fonts)
	})
})

describe("colorSchemeClass", () => {
	it.each([
		["light", "light"],
		["dark", "dark"],
		["system", undefined],
		[undefined, undefined],
	] as const)("%s → %s", (scheme, expected) => {
		expect(colorSchemeClass(scheme)).toBe(expected)
	})
})
