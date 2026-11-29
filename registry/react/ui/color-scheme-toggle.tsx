"use client"

import * as React from "react"
import { MoonIcon, SunIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
	COLOR_SCHEMES,
	isColorScheme,
	useColorScheme,
	type ColorScheme,
} from "@/hooks/use-color-scheme"
import { cn } from "@/lib/utils"

function ColorSchemeToggle({
	labels,
	className,
	...props
}: Omit<React.ComponentProps<typeof Button>, "children" | "asChild"> & {
	labels: Record<"toggle" | ColorScheme, string>
}) {
	const { colorScheme, setColorScheme } = useColorScheme()

	function handleValueChange(value: string) {
		if (isColorScheme(value)) setColorScheme(value)
	}

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					data-slot="color-scheme-toggle"
					variant="ghost"
					size="icon"
					aria-label={labels.toggle}
					className={cn("relative", className)}
					{...props}
				>
					<SunIcon className="scale-100 rotate-0 transition-transform motion-reduce:transition-none dark:scale-0 dark:-rotate-90" />
					<MoonIcon className="absolute scale-0 rotate-90 transition-transform motion-reduce:transition-none dark:scale-100 dark:rotate-0" />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end" className="w-auto">
				<DropdownMenuRadioGroup value={colorScheme} onValueChange={handleValueChange}>
					{COLOR_SCHEMES.map((scheme) => (
						<DropdownMenuRadioItem key={scheme} value={scheme}>
							{labels[scheme]}
						</DropdownMenuRadioItem>
					))}
				</DropdownMenuRadioGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}

export { ColorSchemeToggle }
