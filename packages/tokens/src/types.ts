export const NEUTRAL_BASES = ["neutral", "slate", "stone", "zinc"] as const
export type NeutralBase = (typeof NEUTRAL_BASES)[number]

export const TOKEN_NAMES = [
	"background",
	"foreground",
	"card",
	"card-foreground",
	"popover",
	"popover-foreground",
	"primary",
	"primary-foreground",
	"secondary",
	"secondary-foreground",
	"muted",
	"muted-foreground",
	"accent",
	"accent-foreground",
	"destructive",
	"destructive-foreground",
	"success",
	"success-foreground",
	"warning",
	"warning-foreground",
	"border",
	"input",
	"ring",
] as const
export type TokenName = (typeof TOKEN_NAMES)[number]

export const COLOR_SCHEMES = ["light", "dark"] as const
export type ColorScheme = (typeof COLOR_SCHEMES)[number]

/** Any CSS color culori can parse, or one value per scheme. */
export type ColorValue = string | { light: string; dark: string }

/** A font family name, or per-platform names (native = expo-font family; omit to keep the platform default). */
export type FontValue = string | { web: string; native?: string }

export interface ThemeConfig {
	colors: {
		primary: ColorValue
		/** Defaults to a subtle neutral surface. */
		secondary?: ColorValue
		/** Hover/active surface. Defaults to a subtle neutral surface. */
		accent?: ColorValue
		neutral?: NeutralBase
	}
	/** Base radius in rem. */
	radius?: number
	fonts?: {
		sans?: FontValue
		heading?: FontValue
		mono?: FontValue
	}
	/** Escape hatch: raw CSS colors that replace generated tokens. */
	overrides?: Partial<Record<ColorScheme, Partial<Record<TokenName, string>>>>
}
