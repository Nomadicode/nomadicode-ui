// Storybook stand-in for Nuxt's `#imports`: only `useColorMode` (from @nuxtjs/color-mode) is used by the registry.
import { applyColorScheme, type ColorSchemeChoice } from "@nomadicode/storybook-shared"
import { usePreferredDark } from "@vueuse/core"
import { reactive, ref } from "vue"

const preference = ref<ColorSchemeChoice>("system")

function toChoice(value: string | undefined): ColorSchemeChoice {
	return value === "light" || value === "dark" ? value : "system"
}

/** Single source for the scheme: the toolbar decorator and the registry's toggle both go through here. */
export function setColorModePreference(value: string | undefined) {
	preference.value = toChoice(value)
	applyColorScheme(preference.value)
}

export function useColorMode() {
	const prefersDark = usePreferredDark()
	return reactive({
		get preference(): string {
			return preference.value
		},
		set preference(value: string) {
			setColorModePreference(value)
		},
		get value(): string {
			if (preference.value !== "system") return preference.value
			return prefersDark.value ? "dark" : "light"
		},
		unknown: false,
		forced: false,
	})
}
