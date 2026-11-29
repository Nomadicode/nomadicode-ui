# @nomadicode/ui-tokens

Turns a small `theme.json` into the full set of shadcn-style tokens for light and dark, as Tailwind v4 CSS (web)
or NativeWind v4 CSS plus a Tailwind preset (Expo).

```bash
pnpm add -D @nomadicode/ui-tokens   # GitHub Packages: needs @nomadicode:registry=https://npm.pkg.github.com in .npmrc
```

## theme.json

```json
{
	"$schema": "./node_modules/@nomadicode/ui-tokens/theme.schema.json",
	"colors": { "primary": "#208eee", "neutral": "neutral" },
	"radius": 0.625,
	"fonts": { "sans": "Inter" }
}
```

| Key                                  | Default         | Notes                                                                                                                                                                       |
| ------------------------------------ | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `colors.primary`                     | required        | Any CSS color. A single value is lifted for dark mode; pass `{ "light", "dark" }` to pick both.                                                                             |
| `colors.secondary`, `colors.accent`  | neutral surface | Optional brand colors for secondary buttons and hover surfaces.                                                                                                             |
| `colors.neutral`                     | `neutral`       | `neutral`, `slate`, `stone` or `zinc`: tints backgrounds, borders and muted text.                                                                                           |
| `radius`                             | `0.625`         | Base radius in rem; `rounded-sm` … `rounded-4xl` scale from it.                                                                                                             |
| `fonts.sans` / `heading` / `mono`    | system stacks   | Family name, or `{ "web", "native" }`. `heading` defaults to `sans`. Load the fonts yourself (next/font, Google Fonts, expo-font); native names are expo-font family names. |
| `overrides.light` / `overrides.dark` | —               | Escape hatch: raw colors for any generated token.                                                                                                                           |

Foreground colors (`primary-foreground`, ...) are chosen for contrast. The CLI warns when a pair falls below WCAG AA
(4.5:1), e.g. a mid-lightness brand color that neither dark nor white text can clear.

## CLI

```bash
nomadicode-theme build --target web --out app/theme.css
nomadicode-theme build --target native --out src/global.css --preset src/theme.preset.js
nomadicode-theme build --target web --out app/theme.css --check   # CI: fail if the output is stale
```

- **web** writes `:root` (light), `.dark` and a `prefers-color-scheme` block (used when `<html>` has neither
  `.dark` nor `.light`), a `dark` custom variant matching both, and the `@theme inline` mapping. Import it after
  `@import "tailwindcss"`.
- **native** writes a complete NativeWind `global.css` (HSL channels, `.dark:root` for dark) and a CommonJS preset
  (`darkMode: "class"`, colors, radius, fonts) for `tailwind.config.js`:
  `presets: [require("nativewind/preset"), require("./src/theme.preset.js")]`.

## API

`validateTheme`, `createPalette`, `renderWebCss`, `renderNativeCss`, `renderNativePreset`, `findContrastIssues`
and the config types are exported for tooling.

## Development

```bash
pnpm --filter @nomadicode/ui-tokens test
pnpm --filter @nomadicode/ui-tokens build
```

Release: bump `version`, then create a GitHub release tagged `v<version>` (or `tokens-v<version>`). The Release
workflow publishes it to GitHub Packages (`next` dist-tag for pre-releases).
