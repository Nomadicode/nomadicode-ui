import { readFile, writeFile, mkdir } from "node:fs/promises"
import { dirname, resolve } from "node:path"
import { parseArgs } from "node:util"

import { createPalette, findContrastIssues, ThemeError } from "./palette"
import { renderNativeCss, renderNativePreset, renderWebCss } from "./render"
import { validateTheme } from "./validate"

const USAGE = `Usage: nomadicode-theme build --target <web|native> --out <file> [options]

Options:
  --config <file>   Theme config (default: theme.json)
  --target <name>   web: Tailwind v4 CSS. native: NativeWind v4 global.css
  --out <file>      Where to write the CSS
  --preset <file>   native only: where to write the Tailwind preset (CommonJS)
  --check           Fail instead of writing when outputs are stale (for CI)`

interface Output {
	path: string
	content: string
}

async function readIfExists(path: string): Promise<string | undefined> {
	try {
		return await readFile(path, "utf8")
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined
		throw error
	}
}

async function loadTheme(configPath: string) {
	const raw = await readIfExists(configPath)
	if (raw === undefined) throw new ThemeError(`${configPath} not found`)
	try {
		return validateTheme(JSON.parse(raw))
	} catch (error) {
		if (error instanceof SyntaxError) throw new ThemeError(`${configPath}: ${error.message}`)
		throw error
	}
}

function buildOutputs(
	target: string,
	out: string,
	preset: string | undefined,
	theme: ReturnType<typeof validateTheme>
): Output[] {
	if (target === "web") {
		if (preset) throw new ThemeError("--preset is only used with --target native")
		return [{ path: out, content: renderWebCss(theme) }]
	}
	if (target === "native") {
		const outputs = [{ path: out, content: renderNativeCss(theme) }]
		if (preset) outputs.push({ path: preset, content: renderNativePreset(theme) })
		return outputs
	}
	throw new ThemeError(`--target must be web or native, got "${target}"`)
}

async function run(argv: string[]): Promise<number> {
	const { values, positionals } = parseArgs({
		args: argv,
		allowPositionals: true,
		options: {
			config: { type: "string", default: "theme.json" },
			target: { type: "string" },
			out: { type: "string" },
			preset: { type: "string" },
			check: { type: "boolean", default: false },
			help: { type: "boolean", short: "h", default: false },
		},
	})

	if (values.help || positionals[0] !== "build" || !values.target || !values.out) {
		process.stdout.write(`${USAGE}\n`)
		return values.help ? 0 : 1
	}

	const theme = await loadTheme(resolve(values.config))
	const outputs = buildOutputs(
		values.target,
		resolve(values.out),
		values.preset && resolve(values.preset),
		theme
	)

	for (const issue of findContrastIssues(createPalette(theme)))
		process.stderr.write(`warning: ${issue}\n`)

	if (values.check) {
		const stale: string[] = []
		for (const output of outputs) {
			if ((await readIfExists(output.path)) !== output.content) stale.push(output.path)
		}
		if (stale.length) {
			process.stderr.write(
				`Theme output is stale, run \`nomadicode-theme build\`:\n  ${stale.join("\n  ")}\n`
			)
			return 1
		}
		return 0
	}

	for (const output of outputs) {
		await mkdir(dirname(output.path), { recursive: true })
		await writeFile(output.path, output.content)
		process.stdout.write(`wrote ${output.path}\n`)
	}
	return 0
}

run(process.argv.slice(2)).then(
	(code) => process.exit(code),
	(error: unknown) => {
		const message =
			error instanceof ThemeError
				? error.message
				: error instanceof Error
					? error.stack
					: String(error)
		process.stderr.write(`nomadicode-theme: ${message}\n`)
		process.exit(1)
	}
)
