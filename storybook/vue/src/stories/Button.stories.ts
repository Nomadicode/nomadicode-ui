import type { Meta, StoryObj } from "@storybook/vue3-vite"
import { ArrowRight, Plus } from "@lucide/vue"

import { Button } from "@/components/ui/button"

const VARIANTS = ["default", "secondary", "outline", "ghost", "link", "destructive"] as const
const SIZES = ["xs", "sm", "default", "lg"] as const
const ICON_SIZES = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const

const meta = {
	title: "Components/Button",
	component: Button,
	args: {
		variant: "default",
		size: "default",
		loading: false,
		disabled: false,
		loadingLabel: "Loading",
		class: "",
	},
	argTypes: {
		variant: { control: "select", options: VARIANTS },
		size: { control: "select", options: [...SIZES, ...ICON_SIZES] },
		class: { control: "text", description: "Merged last, so it overrides any variant class." },
		classes: { control: "object", description: "Internal parts: `spinner`." },
	},
	render: (args) => ({
		components: { Button },
		setup: () => ({ args }),
		template: `<Button v-bind="args">Button</Button>`,
	}),
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Variants: Story = {
	render: (args) => ({
		components: { Button },
		setup: () => ({ args, variants: VARIANTS }),
		template: `<div class="flex flex-wrap items-center gap-3">
			<Button v-for="variant in variants" :key="variant" v-bind="args" :variant="variant">{{ variant }}</Button>
		</div>`,
	}),
}

export const Sizes: Story = {
	render: (args) => ({
		components: { Button, Plus },
		setup: () => ({ args, sizes: SIZES, iconSizes: ICON_SIZES }),
		template: `<div class="flex flex-col gap-4">
			<div class="flex items-center gap-3">
				<Button v-for="size in sizes" :key="size" v-bind="args" :size="size">{{ size }}</Button>
			</div>
			<div class="flex items-center gap-3">
				<Button v-for="size in iconSizes" :key="size" v-bind="args" :size="size" :aria-label="'Add (' + size + ')'"><Plus /></Button>
			</div>
		</div>`,
	}),
}

export const WithIcon: Story = {
	render: (args) => ({
		components: { Button, ArrowRight },
		setup: () => ({ args }),
		template: `<Button v-bind="args">Continue <ArrowRight /></Button>`,
	}),
}

export const Loading: Story = { args: { loading: true } }

export const Disabled: Story = { args: { disabled: true } }

export const AsChild: Story = {
	args: { asChild: true, variant: "outline" },
	render: (args) => ({
		components: { Button },
		setup: () => ({ args }),
		template: `<Button v-bind="args"><a href="#as-child">Link styled as a button</a></Button>`,
	}),
}

export const ClassOverride: Story = {
	args: {
		class: "rounded-full bg-success text-success-foreground hover:bg-success/90",
		classes: { spinner: "text-success-foreground" },
		loading: true,
	},
}
