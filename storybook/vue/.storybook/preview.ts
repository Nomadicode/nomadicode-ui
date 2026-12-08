import type { Decorator, Preview } from "@storybook/vue3-vite"
import { h, watchEffect } from "vue"

import {
	applyTheme,
	themeFromGlobals,
	themeGlobalTypes,
	themeInitialGlobals,
	TOOLBAR_THEME_ORDER,
	TOOLBAR_THEME_STYLE_ID,
	type ThemeGlobals,
} from "@nomadicode/storybook-shared"
import { Toaster } from "@/components/ui/toast"
import { TooltipProvider } from "@/components/ui/tooltip"

import { setColorModePreference } from "../src/nuxt-imports"

import "../src/styles.css"

const withTheme: Decorator = (story, context) => ({
	setup() {
		watchEffect(() => {
			const globals = context.globals as ThemeGlobals
			applyTheme(themeFromGlobals(globals), TOOLBAR_THEME_STYLE_ID, TOOLBAR_THEME_ORDER)
			setColorModePreference(globals.colorScheme)
		})
		return () => h(TooltipProvider, () => [h(story()), h(Toaster)])
	},
})

const preview: Preview = {
	globalTypes: themeGlobalTypes,
	initialGlobals: themeInitialGlobals,
	decorators: [withTheme],
	parameters: {
		layout: "centered",
		controls: { expanded: true, sort: "requiredFirst" },
		backgrounds: { disable: true },
		a11y: { test: "error" },
	},
	tags: ["autodocs"],
}

export default preview
