import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as Text } from "./Text.vue"

export const textVariants = cva("text-base text-foreground", {
  variants: {
    variant: {
      default: "",
      h1: "scroll-m-20 font-heading text-4xl font-extrabold tracking-tight text-balance",
      h2: "scroll-m-20 border-b border-border pb-2 font-heading text-3xl font-semibold tracking-tight first:mt-0",
      h3: "scroll-m-20 font-heading text-2xl font-semibold tracking-tight",
      h4: "scroll-m-20 font-heading text-xl font-semibold tracking-tight",
      p: "leading-7 [&:not(:first-child)]:mt-6",
      lead: "text-xl text-muted-foreground",
      large: "text-lg font-semibold",
      small: "text-sm leading-none font-medium",
      muted: "text-sm text-muted-foreground",
      code: "relative rounded-sm bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold",
      blockquote: "mt-6 border-l-2 pl-6 italic",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

export type TextVariants = VariantProps<typeof textVariants>
