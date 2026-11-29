import * as React from "react"
import type { LucideIcon, LucideProps } from "lucide-react"

import { cn } from "@/lib/utils"

function Icon({
	as: IconComponent,
	size = 16,
	className,
	"aria-hidden": ariaHidden = true,
	...props
}: Omit<LucideProps, "size"> & {
	as: LucideIcon
	size?: number
}) {
	return (
		<IconComponent
			data-slot="icon"
			size={size}
			aria-hidden={ariaHidden}
			className={cn("shrink-0", className)}
			{...props}
		/>
	)
}

export { Icon }
