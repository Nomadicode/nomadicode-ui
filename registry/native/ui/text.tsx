import { Slot } from "@rn-primitives/slot";
import { cva, type VariantProps } from "class-variance-authority";
import {
  createContext,
  useContext,
  type ComponentProps,
  type RefAttributes,
} from "react";
import { Platform, Text as RNText, type Role } from "react-native";

import { cn } from "@/lib/utils";

const textVariants = cva(
  cn("text-base text-foreground", Platform.select({ web: "select-text" })),
  {
    variants: {
      variant: {
        default: "",
        h1: cn(
          "text-center font-heading text-4xl font-extrabold tracking-tight",
          Platform.select({ web: "scroll-m-20 text-balance" }),
        ),
        h2: cn(
          "border-b border-border pb-2 font-heading text-3xl font-semibold tracking-tight",
          Platform.select({ web: "scroll-m-20 first:mt-0" }),
        ),
        h3: cn(
          "font-heading text-2xl font-semibold tracking-tight",
          Platform.select({ web: "scroll-m-20" }),
        ),
        h4: cn(
          "font-heading text-xl font-semibold tracking-tight",
          Platform.select({ web: "scroll-m-20" }),
        ),
        p: "mt-3 leading-7 sm:mt-6",
        lead: "text-xl text-muted-foreground",
        large: "text-lg font-semibold",
        small: "text-sm font-medium leading-none",
        muted: "text-sm text-muted-foreground",
        code: "relative rounded bg-muted px-1 py-0.5 font-mono text-sm font-semibold",
        blockquote: "mt-4 border-l-2 border-border pl-3 italic sm:mt-6 sm:pl-6",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

type TextVariantProps = VariantProps<typeof textVariants>;

type TextVariant = NonNullable<TextVariantProps["variant"]>;

const ROLE: Partial<Record<TextVariant, Role>> = {
  h1: "heading",
  h2: "heading",
  h3: "heading",
  h4: "heading",
  p: Platform.select({ web: "paragraph" as Role }),
  lead: Platform.select({ web: "paragraph" as Role }),
  muted: Platform.select({ web: "paragraph" as Role }),
  blockquote: Platform.select({ web: "blockquote" as Role }),
  code: Platform.select({ web: "code" as Role }),
};

const ARIA_LEVEL: Partial<Record<TextVariant, number>> = {
  h1: 1,
  h2: 2,
  h3: 3,
  h4: 4,
};

/** Text classes inherited by every `Text` (and `Icon`/`Spinner`) rendered inside a component, e.g. a Button. */
const TextClassContext = createContext<string | undefined>(undefined);

type TextProps = ComponentProps<typeof RNText> &
  RefAttributes<RNText> &
  TextVariantProps & { asChild?: boolean };

function Text({
  className,
  asChild = false,
  variant = "default",
  ...props
}: TextProps) {
  const textClass = useContext(TextClassContext);
  const Component = asChild ? Slot : RNText;
  const role = variant ? ROLE[variant] : undefined;
  const ariaLevel = variant ? ARIA_LEVEL[variant] : undefined;

  return (
    <Component
      className={cn(textVariants({ variant }), textClass, className)}
      role={role}
      aria-level={ariaLevel}
      {...props}
    />
  );
}

export { Text, TextClassContext, textVariants };
export type { TextProps };
