import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowRight, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"

const VARIANTS = ["default", "secondary", "outline", "ghost", "link", "destructive"] as const
const SIZES = ["xs", "sm", "default", "lg"] as const
const ICON_SIZES = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const

const meta = {
	title: "Components/Button",
	component: Button,
	args: {
		children: "Button",
		variant: "default",
		size: "default",
		loading: false,
		disabled: false,
		loadingLabel: "Loading",
		className: "",
	},
	argTypes: {
		variant: { control: "select", options: VARIANTS },
		size: { control: "select", options: [...SIZES, ...ICON_SIZES] },
		className: { control: "text", description: "Merged last, so it overrides any variant class." },
		classes: { control: "object", description: "Internal parts: `spinner`." },
		asChild: { control: false },
	},
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Variants: Story = {
	render: (args) => (
		<div className="flex flex-wrap items-center gap-3">
			{VARIANTS.map((variant) => (
				<Button key={variant} {...args} variant={variant}>
					{variant}
				</Button>
			))}
		</div>
	),
}

export const Sizes: Story = {
	render: (args) => (
		<div className="flex flex-col gap-4">
			<div className="flex items-center gap-3">
				{SIZES.map((size) => (
					<Button key={size} {...args} size={size}>
						{size}
					</Button>
				))}
			</div>
			<div className="flex items-center gap-3">
				{ICON_SIZES.map((size) => (
					<Button key={size} {...args} size={size} aria-label={`Add (${size})`}>
						<Plus />
					</Button>
				))}
			</div>
		</div>
	),
}

export const WithIcon: Story = {
	args: {
		children: (
			<>
				Continue <ArrowRight />
			</>
		),
	},
}

export const Loading: Story = { args: { loading: true, children: "Saving" } }

export const Disabled: Story = { args: { disabled: true } }

export const AsChild: Story = {
	args: {
		asChild: true,
		variant: "outline",
		children: <a href="#as-child">Link styled as a button</a>,
	},
}

export const ClassNameOverride: Story = {
	args: {
		className: "rounded-full bg-success text-success-foreground hover:bg-success/90",
		classes: { spinner: "text-success-foreground" },
		loading: true,
		children: "Custom",
	},
}
