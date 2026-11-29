import type { NeutralBase } from "./types"

export type Lch = readonly [l: number, c: number, h: number]

export interface NeutralScale {
	foreground: Lch
	subtle: Lch
	mutedForeground: Lch
	border: Lch
	darkCard: Lch
	darkSubtle: Lch
	darkMutedForeground: Lch
}

// shadcn/ui base colors (oklch). Light mutedForeground is darkened from stock (~0.555) to pass WCAG AA on muted.
export const NEUTRAL_SCALES: Record<NeutralBase, NeutralScale> = {
	neutral: {
		foreground: [0.145, 0, 0],
		subtle: [0.97, 0, 0],
		mutedForeground: [0.53, 0, 0],
		border: [0.922, 0, 0],
		darkCard: [0.205, 0, 0],
		darkSubtle: [0.269, 0, 0],
		darkMutedForeground: [0.708, 0, 0],
	},
	zinc: {
		foreground: [0.141, 0.005, 285.823],
		subtle: [0.967, 0.001, 286.375],
		mutedForeground: [0.53, 0.016, 285.938],
		border: [0.92, 0.004, 286.32],
		darkCard: [0.21, 0.006, 285.885],
		darkSubtle: [0.274, 0.006, 286.033],
		darkMutedForeground: [0.705, 0.015, 286.067],
	},
	slate: {
		foreground: [0.129, 0.042, 264.695],
		subtle: [0.968, 0.007, 247.896],
		mutedForeground: [0.53, 0.046, 257.417],
		border: [0.929, 0.013, 255.508],
		darkCard: [0.208, 0.042, 265.755],
		darkSubtle: [0.279, 0.041, 260.031],
		darkMutedForeground: [0.704, 0.04, 256.788],
	},
	stone: {
		foreground: [0.147, 0.004, 49.25],
		subtle: [0.97, 0.001, 106.424],
		mutedForeground: [0.53, 0.013, 58.071],
		border: [0.923, 0.003, 48.717],
		darkCard: [0.216, 0.006, 56.043],
		darkSubtle: [0.268, 0.007, 34.298],
		darkMutedForeground: [0.709, 0.01, 56.259],
	},
}
