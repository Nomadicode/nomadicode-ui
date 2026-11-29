import * as CheckboxPrimitive from "@rn-primitives/checkbox";
import { Check } from "lucide-react-native";
import type { ComponentProps } from "react";
import { Platform } from "react-native";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

// 16pt box + 2 × 14pt slop keeps the 44pt minimum touch target.
const DEFAULT_HIT_SLOP = 14;

type CheckboxPart = "indicator" | "icon";

type CheckboxProps = ComponentProps<typeof CheckboxPrimitive.Root> & {
  classes?: Partial<Record<CheckboxPart, string>>;
};

function Checkbox({ className, classes, ...props }: CheckboxProps) {
  return (
    <CheckboxPrimitive.Root
      className={cn(
        "size-4 shrink-0 rounded-sm border border-input shadow-sm shadow-black/5 dark:bg-input/30",
        Platform.select({
          web: "peer cursor-default outline-none transition-shadow focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
          native: "overflow-hidden",
        }),
        props.checked && "border-primary",
        props.disabled && "opacity-50",
        className,
      )}
      hitSlop={DEFAULT_HIT_SLOP}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        className={cn(
          "h-full w-full items-center justify-center bg-primary",
          classes?.indicator,
        )}
      >
        <Icon
          as={Check}
          size={12}
          strokeWidth={Platform.OS === "web" ? 2.5 : 3.5}
          className={cn("text-primary-foreground", classes?.icon)}
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
export type { CheckboxProps };
