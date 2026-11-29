// Builds the three registries into public/r/<framework>/ and fails if their item names drift apart.
import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"

const ROOT = resolve(import.meta.dirname, "..")

const REGISTRIES = [
	{ framework: "react", cli: "shadcn" },
	{ framework: "vue", cli: "shadcn-vue" },
	{ framework: "native", cli: "shadcn" },
]

// Items that only make sense on some platforms; everything else must exist in all three.
const PLATFORM_ONLY = new Set(["native-only-animated-view"])

function itemNames(framework) {
	const registry = JSON.parse(
		readFileSync(resolve(ROOT, "registry", framework, "registry.json"), "utf8")
	)
	return new Set(registry.items.map((item) => item.name).filter((name) => !PLATFORM_ONLY.has(name)))
}

function checkParity() {
	const sets = Object.fromEntries(
		REGISTRIES.map(({ framework }) => [framework, itemNames(framework)])
	)
	const all = new Set(Object.values(sets).flatMap((set) => [...set]))
	const missing = []
	for (const name of all) {
		for (const [framework, set] of Object.entries(sets)) {
			if (!set.has(name)) missing.push(`${framework} is missing "${name}"`)
		}
	}
	return missing
}

const missing = checkParity()
if (missing.length) {
	process.stderr.write(`Registry parity check failed:\n  ${missing.join("\n  ")}\n`)
	process.exit(1)
}

if (process.argv.includes("--check")) process.exit(0)

for (const { framework, cli } of REGISTRIES) {
	execFileSync(
		"pnpm",
		[
			"exec",
			cli,
			"build",
			`registry/${framework}/registry.json`,
			"--output",
			`public/r/${framework}`,
		],
		{ cwd: ROOT, stdio: "inherit" }
	)
}
