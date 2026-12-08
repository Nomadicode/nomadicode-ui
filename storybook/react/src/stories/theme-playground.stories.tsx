import type { Meta, StoryObj } from "@storybook/react-vite"
import { useEffect } from "react"

import {
	applyTheme,
	DEFAULT_THEME,
	PLAYGROUND_THEME_ORDER,
	PLAYGROUND_THEME_STYLE_ID,
	removeTheme,
} from "@nomadicode/storybook-shared"
import type { NeutralBase } from "@nomadicode/ui-tokens"

import { ThemeSample } from "./theme-sample"

interface PlaygroundArgs {
	primary: string
	secondary: string
	accent: string
	neutral: NeutralBase
	radius: number
	sans: string
}

function ThemePlayground({ primary, secondary, accent, neutral, radius, sans }: PlaygroundArgs) {
	useEffect(() => {
		applyTheme(
			{
				colors: {
					primary,
					neutral,
					...(secondary && { secondary }),
					...(accent && { accent }),
				},
				radius,
				fonts: { sans },
			},
			PLAYGROUND_THEME_STYLE_ID,
			PLAYGROUND_THEME_ORDER
		)
	}, [primary, secondary, accent, neutral, radius, sans])

	useEffect(() => () => removeTheme(PLAYGROUND_THEME_STYLE_ID), [])

	return <ThemeSample />
}

const meta = {
	title: "Theme/Playground",
	component: ThemePlayground,
	parameters: {
		layout: "padded",
		docs: {
			description: {
				component:
					"Try theme.json values live. Secondary/accent left empty fall back to the neutral surface. Copy the values you like into the project's `theme.json` and run `pnpm theme`.",
			},
		},
	},
	args: {
		primary: String(DEFAULT_THEME.colors.primary),
		secondary: "",
		accent: "",
		neutral: "neutral",
		radius: DEFAULT_THEME.radius ?? 0.625,
		sans: "Inter",
	},
	argTypes: {
		primary: { control: "color" },
		secondary: { control: "color" },
		accent: { control: "color" },
		neutral: { control: "inline-radio", options: ["neutral", "slate", "stone", "zinc"] },
		radius: { control: { type: "range", min: 0, max: 2, step: 0.125 } },
		sans: { control: "text", description: "Font family (must be loaded; Inter is)." },
	},
} satisfies Meta<typeof ThemePlayground>

export default meta

export const Playground: StoryObj<typeof meta> = {}
