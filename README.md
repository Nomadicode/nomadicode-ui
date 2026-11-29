# nomadicode-ui

The Nomadicode design system: one small theme file, and the same components with the same API in Next (React),
Nuxt (Vue) and Expo (React Native). It ships pre-installed in
[nomadicode-ui-starter](https://github.com/Nomadicode/nomadicode-ui-starter).

| Part                                 | What                                                               | Delivered as                                          |
| ------------------------------------ | ------------------------------------------------------------------ | ----------------------------------------------------- |
| [`packages/tokens`](packages/tokens) | `theme.json` → light/dark tokens for Tailwind v4 and NativeWind v4 | npm package `@nomadicode/ui-tokens` (GitHub Packages) |
| [`registry/react`](registry/react)   | shadcn/ui + radix-ui components                                    | shadcn registry, copied into the project              |
| [`registry/vue`](registry/vue)       | shadcn-vue + reka-ui components                                    | shadcn-vue registry, copied into the project          |
| [`registry/native`](registry/native) | React Native Reusables + @rn-primitives components                 | shadcn registry, copied into the project              |

Theme updates come from the package; component code is owned by each project once added, so it can be edited
freely. The component contract (variants, sizes, `className`/`class` passthrough, `classes` for internal parts) is
in [docs/COMPONENT_SPEC.md](docs/COMPONENT_SPEC.md).

## Using it in a project

The starter variants are already set up. In another project:

1. Add the registry to `components.json`:

   ```json
   "registries": { "@nomadicode": "https://ui.nomadicode.com/r/react/{name}.json" }
   ```

   (`/r/vue/` for Nuxt, `/r/native/` for Expo.)

2. Add components: `pnpm dlx shadcn add @nomadicode/button @nomadicode/dialog` (Nuxt: `shadcn-vue add`).
3. Add `theme.json` and generate the theme with `nomadicode-theme build` (see the
   [tokens README](packages/tokens/README.md)).

## Theming

Change `theme.json` and rebuild the theme; everything else follows. Keep the knobs small: primary (and optionally
secondary/accent), a neutral base, radius and fonts. For a one-off look, pass `className`/`class` to any part, or
`classes={{ ... }}` for parts a component renders internally. For a project-wide variant, edit the exported
`cva` definition (`buttonVariants`, ...) in the copied component.

## Development

```bash
pnpm install
pnpm test               # tokens unit tests
pnpm build              # build @nomadicode/ui-tokens
pnpm registry:build     # build all registries into public/r/ (fails if a component is missing from one)
```

Serve `public/` locally (`python3 -m http.server 4100 --directory public`) and point a project's registry URL at
`http://localhost:4100/r/<framework>/{name}.json` to test changes before deploying.

## Adding a component

See [Adding a custom component](docs/COMPONENT_SPEC.md#adding-a-custom-component): write it in all three
registries, register it with the same name, and add it to the starter `/ui` kitchen-sink pages.

## Deployment

- **Tokens:** bump `packages/tokens/package.json`, then create a GitHub release tagged `v<version>` (or
  `tokens-v<version>`). Publishing the release runs the Release workflow, which tests, builds and publishes to
  GitHub Packages. Pre-releases publish under the `next` dist-tag.
- **Registries:** `public/` (after `pnpm registry:build`) is a static site for Cloudflare Pages at
  `ui.nomadicode.com`.
