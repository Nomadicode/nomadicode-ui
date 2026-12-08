import type { Decorator, Preview } from "@storybook/react-vite"
import { useEffect } from "react"

import {
	applyColorScheme,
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

import "../src/styles.css"

const withTheme: Decorator = (Story, context) => {
	const globals = context.globals as ThemeGlobals
	useEffect(() => {
		applyTheme(themeFromGlobals(globals), TOOLBAR_THEME_STYLE_ID, TOOLBAR_THEME_ORDER)
		applyColorScheme(globals.colorScheme)
	}, [globals.colorScheme, globals.primary, globals.neutral, globals.radius])

	return (
		<TooltipProvider>
			<Story />
			<Toaster />
		</TooltipProvider>
	)
}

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
