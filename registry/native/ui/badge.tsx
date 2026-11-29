import { Slot } from "@rn-primitives/slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, RefAttributes } from "react";
import { Platform, View } from "react-native";

import { TextClassContext } from "@/components/ui/text";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  cn(
    "group shrink-0 flex-row items-center justify-center gap-1 self-start overflow-hidden rounded-full border border-border px-2 py-0.5",
    Platform.select({
      web: "w-fit whitespace-nowrap transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none",
    }),
  ),
  {
    variants: {
      variant: {
        default: cn(
          "border-transparent bg-primary",
          Platform.select({ web: "[a&]:hover:bg-primary/90" }),
        ),
        secondary: cn(
          "border-transparent bg-secondary",
          Platform.select({ web: "[a&]:hover:bg-secondary/90" }),
        ),
        outline: Platform.select({
          web: "[a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        }),
        destructive: cn(
          "border-transparent bg-destructive",
          Platform.select({ web: "[a&]:hover:bg-destructive/90" }),
        ),
        success: cn(
          "border-transparent bg-success",
          Platform.select({ web: "[a&]:hover:bg-success/90" }),
        ),
        warning: cn(
          "border-transparent bg-warning",
          Platform.select({ web: "[a&]:hover:bg-warning/90" }),
        ),
      },
    },
    defaultVariants: { variant: "default" },
  },
);

const badgeTextVariants = cva("text-xs font-medium", {
  variants: {
    variant: {
      default: "text-primary-foreground",
      secondary: "text-secondary-foreground",
      outline: "text-foreground",
      destructive: "text-destructive-foreground",
      success: "text-success-foreground",
      warning: "text-warning-foreground",
    },
  },
  defaultVariants: { variant: "default" },
});

type BadgeProps = ComponentProps<typeof View> &
  RefAttributes<View> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean };

function Badge({ className, variant, asChild, ...props }: BadgeProps) {
  const Component = asChild ? Slot : View;

  return (
    <TextClassContext.Provider value={badgeTextVariants({ variant })}>
      <Component
        className={cn(badgeVariants({ variant }), className)}
        {...props}
      />
    </TextClassContext.Provider>
  );
}

export { Badge, badgeTextVariants, badgeVariants };
export type { BadgeProps };
