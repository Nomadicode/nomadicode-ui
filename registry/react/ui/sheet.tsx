"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { XIcon } from "lucide-react"
import { Dialog as SheetPrimitive } from "radix-ui"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const sheetVariants = cva(
	"fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition duration-200 ease-in-out data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:animate-none motion-reduce:transition-none",
	{
		variants: {
			side: {
				right:
					"inset-y-0 right-0 h-full w-3/4 border-l data-open:slide-in-from-right-10 data-closed:slide-out-to-right-10 sm:max-w-sm",
				left: "inset-y-0 left-0 h-full w-3/4 border-r data-open:slide-in-from-left-10 data-closed:slide-out-to-left-10 sm:max-w-sm",
				top: "inset-x-0 top-0 h-auto border-b data-open:slide-in-from-top-10 data-closed:slide-out-to-top-10",
				bottom:
					"inset-x-0 bottom-0 h-auto border-t data-open:slide-in-from-bottom-10 data-closed:slide-out-to-bottom-10",
			},
		},
		defaultVariants: {
			side: "right",
		},
	}
)

type SheetVariantProps = VariantProps<typeof sheetVariants>

type SheetContentPart = "overlay" | "close"

function Sheet({ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>) {
	return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({ ...props }: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
	return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({ ...props }: React.ComponentProps<typeof SheetPrimitive.Close>) {
	return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetContent({
	className,
	classes,
	children,
	side = "right",
	showCloseButton = true,
	closeLabel = "Close",
	...props
}: React.ComponentProps<typeof SheetPrimitive.Content> &
	SheetVariantProps & {
		showCloseButton?: boolean
		closeLabel?: string
		classes?: Partial<Record<SheetContentPart, string>>
	}) {
	return (
		<SheetPrimitive.Portal data-slot="sheet-portal">
			<SheetPrimitive.Overlay
				data-slot="sheet-overlay"
				className={cn(
					"fixed inset-0 z-50 bg-background/80 backdrop-blur-xs duration-100 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:animate-none",
					classes?.overlay
				)}
			/>
			<SheetPrimitive.Content
				data-slot="sheet-content"
				data-side={side}
				className={cn(sheetVariants({ side }), className)}
				{...props}
			>
				{children}
				{showCloseButton && (
					<SheetPrimitive.Close data-slot="sheet-close" asChild>
						<Button
							variant="ghost"
							size="icon-sm"
							className={cn("absolute top-3 right-3", classes?.close)}
						>
							<XIcon />
							<span className="sr-only">{closeLabel}</span>
						</Button>
					</SheetPrimitive.Close>
				)}
			</SheetPrimitive.Content>
		</SheetPrimitive.Portal>
	)
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="sheet-header"
			className={cn("flex flex-col gap-0.5 p-4", className)}
			{...props}
		/>
	)
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="sheet-footer"
			className={cn("mt-auto flex flex-col gap-2 p-4", className)}
			{...props}
		/>
	)
}

function SheetTitle({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Title>) {
	return (
		<SheetPrimitive.Title
			data-slot="sheet-title"
			className={cn("font-heading text-base font-medium text-foreground", className)}
			{...props}
		/>
	)
}

function SheetDescription({
	className,
	...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
	return (
		<SheetPrimitive.Description
			data-slot="sheet-description"
			className={cn("text-sm text-muted-foreground", className)}
			{...props}
		/>
	)
}

export {
	Sheet,
	SheetTrigger,
	SheetContent,
	SheetHeader,
	SheetFooter,
	SheetTitle,
	SheetDescription,
	SheetClose,
	sheetVariants,
	type SheetVariantProps,
}
