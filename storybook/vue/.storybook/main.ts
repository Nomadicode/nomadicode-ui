import { fileURLToPath } from "node:url"

import type { StorybookConfig } from "@storybook/vue3-vite"
import tailwindcss from "@tailwindcss/vite"
import vue from "@vitejs/plugin-vue"

const local = (path: string) => fileURLToPath(new URL(path, import.meta.url))
const registry = (path: string) => local(`../../../registry/vue/${path}`)

const config: StorybookConfig = {
	framework: "@storybook/vue3-vite",
	stories: ["../src/**/*.mdx", "../src/**/*.stories.ts"],
	addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
	core: { disableTelemetry: true },
	viteFinal: (viteConfig) => {
		viteConfig.plugins = [...(viteConfig.plugins ?? []), vue(), tailwindcss()]
		viteConfig.resolve = {
			...viteConfig.resolve,
			dedupe: ["vue"],
			alias: [
				{ find: "@/components/ui", replacement: registry("ui") },
				{ find: "@/lib", replacement: registry("lib") },
				{ find: "@/composables", replacement: registry("composables") },
				{ find: "#imports", replacement: local("../src/nuxt-imports.ts") },
			],
		}
		return viteConfig
	},
}

export default config
