import { createRequire } from "node:module"
import { mkdtempSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

import { renderNativeCss, renderNativePreset, renderWebCss } from "./render"
import type { ThemeConfig } from "./types"

const theme: ThemeConfig = {
	colors: { primary: "#2563eb", neutral: "zinc" },
	radius: 0.5,
	fonts: { sans: "Inter", mono: { web: "JetBrains Mono", native: "JetBrainsMono_400Regular" } },
}

describe("renderWebCss", () => {
	const css = renderWebCss(theme)

	it("emits light, system-dark and class-dark token blocks", () => {
		expect(css).toMatch(/:root \{[^}]*--primary: oklch\(/)
		expect(css).toContain("@media (prefers-color-scheme: dark) {\n\t:root:not(.light) {")
		expect(css).toMatch(/\.dark \{\n\tcolor-scheme: dark;/)
	})

	it("maps every token into the Tailwind theme", () => {
		expect(css).toContain("--color-primary-foreground: var(--primary-foreground);")
		expect(css).toContain("--color-warning: var(--warning);")
		expect(css).toContain("--radius-lg: calc(var(--radius) * 1);")
	})

	it("writes radius and font stacks", () => {
		expect(css).toContain("--radius: 0.5rem;")
		expect(css).toContain('--font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;')
		expect(css).toContain('--font-heading: "Inter", ui-sans-serif')
		expect(css).toContain('--font-mono: "JetBrains Mono", ui-monospace')
	})

	it("passes stacks and var() references through", () => {
		const out = renderWebCss({
			colors: { primary: "red" },
			fonts: { sans: "var(--font-inter), sans-serif" },
		})
		expect(out).toContain("--font-sans: var(--font-inter), sans-serif;")
	})

	it("is deterministic", () => {
		expect(renderWebCss(theme)).toBe(css)
	})
})

describe("renderNativeCss", () => {
	const css = renderNativeCss(theme)

	it("emits HSL channels for light and class-based dark", () => {
		expect(css).toMatch(/:root \{[^}]*--primary: [\d.]+ [\d.]+% [\d.]+%;/)
		expect(css).toContain(".dark:root {")
		expect(css).toContain("@tailwind utilities;")
	})

	it("blends translucent dark borders onto the background", () => {
		const darkBlock = css.slice(css.indexOf(".dark:root"))
		expect(darkBlock).toMatch(/--border: [\d.]+ [\d.]+% [\d.]+%;/)
		expect(darkBlock).not.toContain("/")
	})
})

describe("renderNativePreset", () => {
	const dir = mkdtempSync(join(tmpdir(), "ui-tokens-"))
	const file = join(dir, "preset.cjs")
	writeFileSync(file, renderNativePreset(theme))
	const preset = createRequire(import.meta.url)(file)

	it("is a loadable CommonJS Tailwind preset", () => {
		expect(preset.darkMode).toBe("class")
		expect(preset.theme.extend.colors.primary).toEqual({
			DEFAULT: "hsl(var(--primary) / <alpha-value>)",
			foreground: "hsl(var(--primary-foreground) / <alpha-value>)",
		})
		expect(preset.theme.extend.colors.border).toBe("hsl(var(--border) / <alpha-value>)")
	})

	it("bakes the radius scale and native font names", () => {
		expect(preset.theme.extend.borderRadius.lg).toBe("0.5rem")
		expect(preset.theme.extend.borderRadius.sm).toBe("0.3rem")
		expect(preset.theme.extend.fontFamily).toEqual({
			sans: ["Inter"],
			heading: ["Inter"],
			mono: ["JetBrainsMono_400Regular"],
		})
	})
})

describe("native fonts", () => {
	it("skips families with no native name", () => {
		const preset = renderNativePreset({
			colors: { primary: "red" },
			fonts: { sans: { web: "Inter" } },
		})
		expect(preset).toContain('"fontFamily": {}')
	})
})

describe("native color precision", () => {
	it("renders pure white and black without gamut noise", () => {
		const css = renderNativeCss({ colors: { primary: "#000" } })
		expect(css).toContain("--background: 0 0% 100%;")
		expect(css).toContain("--primary: 0 0% 0%;")
	})
})
