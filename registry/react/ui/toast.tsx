"use client"

import * as React from "react"
import {
	CircleCheckIcon,
	InfoIcon,
	Loader2Icon,
	OctagonXIcon,
	TriangleAlertIcon,
} from "lucide-react"
import { Toaster as Sonner, toast, type ToasterProps } from "sonner"

import { useColorScheme } from "@/hooks/use-color-scheme"
import { cn } from "@/lib/utils"

type ToasterPart = "toast" | "title" | "description" | "actionButton" | "cancelButton"

function Toaster({
	classes,
	toastOptions,
	...props
}: Omit<ToasterProps, "theme"> & {
	classes?: Partial<Record<ToasterPart, string>>
}) {
	const { colorScheme } = useColorScheme()

	return (
		<Sonner
			theme={colorScheme}
			className="toaster group"
			icons={{
				success: <CircleCheckIcon className="size-4" />,
				info: <InfoIcon className="size-4" />,
				warning: <TriangleAlertIcon className="size-4" />,
				error: <OctagonXIcon className="size-4" />,
				loading: <Loader2Icon className="size-4 animate-spin motion-reduce:animate-none" />,
			}}
			style={
				{
					"--normal-bg": "var(--popover)",
					"--normal-text": "var(--popover-foreground)",
					"--normal-border": "var(--border)",
					"--border-radius": "var(--radius)",
				} as React.CSSProperties
			}
			toastOptions={{
				...toastOptions,
				classNames: {
					...toastOptions?.classNames,
					toast: cn("font-sans", toastOptions?.classNames?.toast, classes?.toast),
					title: cn(toastOptions?.classNames?.title, classes?.title),
					description: cn(
						"text-muted-foreground!",
						toastOptions?.classNames?.description,
						classes?.description
					),
					actionButton: cn(
						"bg-primary! text-primary-foreground!",
						toastOptions?.classNames?.actionButton,
						classes?.actionButton
					),
					cancelButton: cn(
						"bg-muted! text-muted-foreground!",
						toastOptions?.classNames?.cancelButton,
						classes?.cancelButton
					),
				},
			}}
			{...props}
		/>
	)
}

export { Toaster, toast }
