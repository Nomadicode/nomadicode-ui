"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Switch as SwitchPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

const switchVariants = cva(
	"peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent transition-all outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 motion-reduce:transition-none dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:bg-primary data-unchecked:bg-input dark:data-unchecked:bg-input/80 data-disabled:cursor-not-allowed data-disabled:opacity-50",
	{
		variants: {
			size: {
				default: "h-[18.4px] w-8",
				sm: "h-3.5 w-6",
			},
		},
		defaultVariants: {
			size: "default",
		},
	}
)

type SwitchVariantProps = VariantProps<typeof switchVariants>

type SwitchPart = "thumb"

function Switch({
	className,
	classes,
	size = "default",
	...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> &
	SwitchVariantProps & {
		classes?: Partial<Record<SwitchPart, string>>
	}) {
	return (
		<SwitchPrimitive.Root
			data-slot="switch"
			data-size={size}
			className={cn(switchVariants({ size }), className)}
			{...props}
		>
			<SwitchPrimitive.Thumb
				data-slot="switch-thumb"
				className={cn(
					"pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 data-checked:translate-x-[calc(100%-2px)] data-unchecked:translate-x-0 motion-reduce:transition-none dark:data-checked:bg-primary-foreground dark:data-unchecked:bg-foreground",
					classes?.thumb
				)}
			/>
		</SwitchPrimitive.Root>
	)
}

export { Switch, switchVariants, type SwitchVariantProps }
