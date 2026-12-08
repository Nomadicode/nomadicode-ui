export {
	applyColorScheme,
	applyTheme,
	colorSchemeClass,
	DEFAULT_THEME,
	removeTheme,
	themeFromGlobals,
	type ColorSchemeChoice,
	type ThemeGlobals,
} from "./theme"
export { themeGlobalTypes, themeInitialGlobals } from "./toolbar"

/** `<style>` ids and order: the toolbar theme, and the Theme Playground story that layers on top of it. */
export const TOOLBAR_THEME_STYLE_ID = "nomadicode-toolbar-theme"
export const PLAYGROUND_THEME_STYLE_ID = "nomadicode-playground-theme"
export const TOOLBAR_THEME_ORDER = 0
export const PLAYGROUND_THEME_ORDER = 1
