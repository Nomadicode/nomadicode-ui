import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as Switch } from "./Switch.vue"

export const switchVariants = cva(
  "peer group/switch data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all motion-reduce:transition-none outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        default: "h-[1.15rem] w-8",
        sm: "h-3.5 w-6",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
)

export type SwitchVariants = VariantProps<typeof switchVariants>
