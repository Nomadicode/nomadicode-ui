import * as SwitchPrimitives from "@rn-primitives/switch";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { Platform } from "react-native";

import { cn } from "@/lib/utils";

const switchVariants = cva(
  cn(
    "flex shrink-0 flex-row items-center rounded-full border border-transparent shadow-sm shadow-black/5",
    Platform.select({
      web: "peer inline-flex outline-none transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed",
    }),
  ),
  {
    variants: {
      size: {
        default: "h-5 w-9",
        sm: "h-4 w-7",
      },
    },
    defaultVariants: { size: "default" },
  },
);

const switchThumbVariants = cva(
  cn(
    "rounded-full bg-background transition-transform",
    Platform.select({ web: "pointer-events-none block ring-0" }),
  ),
  {
    variants: {
      size: { default: "size-4", sm: "size-3" },
      checked: {
        true: "dark:bg-primary-foreground",
        false: "translate-x-0 dark:bg-foreground",
      },
    },
    compoundVariants: [
      { size: "default", checked: true, className: "translate-x-4" },
      { size: "sm", checked: true, className: "translate-x-3" },
    ],
    defaultVariants: { size: "default", checked: false },
  },
);

// Keeps the 44pt minimum touch target around the 20pt (16pt small) track.
const HIT_SLOP = { default: 12, sm: 14 } as const;

type SwitchPart = "thumb";

type SwitchProps = ComponentProps<typeof SwitchPrimitives.Root> &
  VariantProps<typeof switchVariants> & {
    classes?: Partial<Record<SwitchPart, string>>;
  };

function Switch({ className, classes, size, ...props }: SwitchProps) {
  return (
    <SwitchPrimitives.Root
      className={cn(
        switchVariants({ size }),
        props.checked ? "bg-primary" : "bg-input dark:bg-input/80",
        props.disabled && "opacity-50",
        className,
      )}
      hitSlop={HIT_SLOP[size ?? "default"]}
      {...props}
    >
      <SwitchPrimitives.Thumb
        className={cn(
          switchThumbVariants({ size, checked: props.checked }),
          classes?.thumb,
        )}
      />
    </SwitchPrimitives.Root>
  );
}

export { Switch, switchVariants };
export type { SwitchProps };
