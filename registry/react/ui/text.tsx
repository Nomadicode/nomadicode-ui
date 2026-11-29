import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const textVariants = cva("", {
	variants: {
		variant: {
			default: "",
			h1: "scroll-m-20 font-heading text-4xl font-extrabold tracking-tight text-balance",
			h2: "scroll-m-20 border-b pb-2 font-heading text-3xl font-semibold tracking-tight first:mt-0",
			h3: "scroll-m-20 font-heading text-2xl font-semibold tracking-tight",
			h4: "scroll-m-20 font-heading text-xl font-semibold tracking-tight",
			p: "leading-7 not-first:mt-6",
			lead: "text-xl text-muted-foreground",
			large: "text-lg font-semibold",
			small: "text-sm leading-none font-medium",
			muted: "text-sm text-muted-foreground",
			code: "relative rounded-sm bg-muted px-1.5 py-0.5 font-mono text-sm font-semibold",
			blockquote: "mt-6 border-l-2 pl-6 italic",
		},
	},
	defaultVariants: {
		variant: "default",
	},
})

type TextVariantProps = VariantProps<typeof textVariants>
type TextVariant = NonNullable<TextVariantProps["variant"]>

const TEXT_ELEMENTS: Record<TextVariant, React.ElementType> = {
	default: "span",
	h1: "h1",
	h2: "h2",
	h3: "h3",
	h4: "h4",
	p: "p",
	lead: "p",
	large: "span",
	small: "span",
	muted: "p",
	code: "code",
	blockquote: "blockquote",
}

function Text({
	className,
	variant = "default",
	asChild = false,
	...props
}: React.HTMLAttributes<HTMLElement> &
	TextVariantProps & {
		asChild?: boolean
	}) {
	const Comp = asChild ? Slot.Root : TEXT_ELEMENTS[variant ?? "default"]

	return (
		<Comp
			data-slot="text"
			data-variant={variant}
			className={cn(textVariants({ variant }), className)}
			{...props}
		/>
	)
}

export { Text, textVariants, type TextVariantProps }
