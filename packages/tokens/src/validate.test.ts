import { describe, expect, it } from "vitest"

import { ThemeError } from "./palette"
import { validateTheme } from "./validate"

describe("validateTheme", () => {
	it("accepts a minimal theme", () => {
		expect(validateTheme({ colors: { primary: "#2563eb" } })).toEqual({
			colors: { primary: "#2563eb" },
		})
	})

	it("accepts a full theme with $schema", () => {
		const theme = {
			$schema: "./node_modules/@nomadicode/ui-tokens/theme.schema.json",
			colors: {
				primary: { light: "#000", dark: "#fff" },
				secondary: "teal",
				accent: "oklch(0.9 0.05 200)",
				neutral: "slate",
			},
			radius: 0.75,
			fonts: { sans: "Inter", heading: { web: "Fraunces", native: "Fraunces_600SemiBold" } },
			overrides: { light: { border: "#ddd" } },
		}
		expect(() => validateTheme(theme)).not.toThrow()
	})

	it.each([
		[null, "theme: expected an object"],
		[{}, "colors: required"],
		[{ colors: {} }, "colors.primary: required"],
		[{ colors: { primary: "nope" } }, '"nope" is not a valid CSS color'],
		[{ colors: { primary: "red", neutral: "gray" } }, "colors.neutral"],
		[{ colors: { primary: "red" }, radius: "8px" }, "radius"],
		[{ colors: { primary: "red" }, spacing: 4 }, "unknown key(s) spacing"],
		[{ colors: { primary: "red" }, fonts: { body: "Inter" } }, "fonts: unknown key(s) body"],
		[
			{ colors: { primary: "red" }, overrides: { light: { brand: "red" } } },
			"overrides.light: unknown key(s) brand",
		],
	])("rejects %j", (input, message) => {
		expect(() => validateTheme(input)).toThrow(ThemeError)
		expect(() => validateTheme(input)).toThrow(message)
	})
})
