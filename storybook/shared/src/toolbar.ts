import { NEUTRAL_BASES } from "@nomadicode/ui-tokens"

const PRIMARY_PRESETS = [
	{ value: "#208eee", title: "Blue (starter)" },
	{ value: "#7c3aed", title: "Violet" },
	{ value: "#059669", title: "Emerald" },
	{ value: "#ea580c", title: "Orange" },
	{ value: "#e11d48", title: "Rose" },
	{ value: "#18181b", title: "Ink" },
]

const RADIUS_PRESETS = [
	{ value: "0", title: "None (0)" },
	{ value: "0.375", title: "Small (0.375rem)" },
	{ value: "0.625", title: "Default (0.625rem)" },
	{ value: "1", title: "Large (1rem)" },
]

/** Storybook `globalTypes`: identical toolbar in the React and Vue Storybooks. */
export const themeGlobalTypes = {
	colorScheme: {
		description: "Color scheme",
		toolbar: {
			title: "Scheme",
			icon: "mirror",
			items: [
				{ value: "light", title: "Light", icon: "sun" },
				{ value: "dark", title: "Dark", icon: "moon" },
				{ value: "system", title: "System", icon: "browser" },
			],
			dynamicTitle: true,
		},
	},
	primary: {
		description: "Primary color",
		toolbar: { title: "Primary", icon: "paintbrush", items: PRIMARY_PRESETS, dynamicTitle: true },
	},
	neutral: {
		description: "Neutral base",
		toolbar: {
			title: "Neutral",
			icon: "contrast",
			items: NEUTRAL_BASES.map((value) => ({ value, title: value })),
			dynamicTitle: true,
		},
	},
	radius: {
		description: "Base radius",
		toolbar: { title: "Radius", icon: "circlehollow", items: RADIUS_PRESETS, dynamicTitle: true },
	},
}

export const themeInitialGlobals = {
	colorScheme: "light",
	primary: PRIMARY_PRESETS[0]!.value,
	neutral: "neutral",
	radius: "0.625",
}
