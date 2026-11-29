import * as React from "react"
import { Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"

function Spinner({
	className,
	"aria-label": ariaLabel = "Loading",
	...props
}: React.ComponentProps<"svg">) {
	return (
		<Loader2
			data-slot="spinner"
			role="status"
			aria-label={ariaLabel}
			className={cn("size-4 animate-spin motion-reduce:animate-none", className)}
			{...props}
		/>
	)
}

export { Spinner }
