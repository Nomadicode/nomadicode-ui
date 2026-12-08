import { fileURLToPath } from "node:url"

import type { StorybookConfig } from "@storybook/react-vite"
import tailwindcss from "@tailwindcss/vite"

const registry = (path: string) =>
	fileURLToPath(new URL(`../../../registry/react/${path}`, import.meta.url))

// The Vue Storybook is composed in: its dev server in development, its static build (built into ./vue) otherwise.
const vueStorybookUrl = process.env.NODE_ENV === "production" ? "./vue" : "http://localhost:6007"

const config: StorybookConfig = {
	framework: "@storybook/react-vite",
	stories: ["../src/**/*.mdx", "../src/**/*.stories.tsx"],
	addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
	core: { disableTelemetry: true },
	refs: {
		vue: { title: "Vue (Nuxt)", url: vueStorybookUrl, expanded: false },
	},
	viteFinal: (viteConfig) => {
		viteConfig.plugins = [...(viteConfig.plugins ?? []), tailwindcss()]
		viteConfig.resolve = {
			...viteConfig.resolve,
			dedupe: ["react", "react-dom"],
			alias: [
				{ find: "@/components/ui", replacement: registry("ui") },
				{ find: "@/lib", replacement: registry("lib") },
				{ find: "@/hooks", replacement: registry("hooks") },
			],
		}
		return viteConfig
	},
}

export default config
