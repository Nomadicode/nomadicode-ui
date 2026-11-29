import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const alertVariants = cva(
	"group/alert relative grid w-full gap-0.5 rounded-lg border px-2.5 py-2 text-left text-sm has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg:not([class*='size-'])]:size-4",
	{
		variants: {
			variant: {
				default: "bg-card text-card-foreground *:[svg]:text-current",
				destructive:
					"border-destructive/40 bg-card text-destructive *:data-[slot=alert-description]:text-destructive/90 *:[svg]:text-current",
				success:
					"border-success/40 bg-card text-success *:data-[slot=alert-description]:text-success/90 *:[svg]:text-current",
				warning: "border-warning bg-card text-foreground *:[svg]:text-warning",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	}
)

type AlertVariantProps = VariantProps<typeof alertVariants>

type AlertPart = "icon"

function Alert({
	className,
	classes,
	variant = "default",
	icon: IconComponent,
	children,
	...props
}: React.ComponentProps<"div"> &
	AlertVariantProps & {
		icon?: LucideIcon
		classes?: Partial<Record<AlertPart, string>>
	}) {
	return (
		<div
			data-slot="alert"
			data-variant={variant}
			role="alert"
			className={cn(alertVariants({ variant }), className)}
			{...props}
		>
			{IconComponent && (
				<IconComponent data-slot="alert-icon" aria-hidden className={classes?.icon} />
			)}
			{children}
		</div>
	)
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="alert-title"
			className={cn(
				"font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
				className
			)}
			{...props}
		/>
	)
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="alert-description"
			className={cn(
				"text-sm text-balance text-muted-foreground group-has-[>svg]/alert:col-start-2 md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
				className
			)}
			{...props}
		/>
	)
}

export { Alert, AlertTitle, AlertDescription, alertVariants, type AlertVariantProps }
