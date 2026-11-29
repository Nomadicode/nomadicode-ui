import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, RefAttributes } from "react";
import { Platform, Pressable, View, type Insets } from "react-native";

import { Spinner } from "@/components/ui/spinner";
import { TextClassContext } from "@/components/ui/text";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  cn(
    "group shrink-0 flex-row items-center justify-center gap-2 rounded-md shadow-none",
    Platform.select({
      web: "whitespace-nowrap outline-none transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0",
    }),
  ),
  {
    variants: {
      variant: {
        default: cn(
          "bg-primary shadow-sm shadow-black/5 active:bg-primary/90",
          Platform.select({ web: "hover:bg-primary/90" }),
        ),
        secondary: cn(
          "bg-secondary shadow-sm shadow-black/5 active:bg-secondary/80",
          Platform.select({ web: "hover:bg-secondary/80" }),
        ),
        outline: cn(
          "border border-border bg-background shadow-sm shadow-black/5 active:bg-accent dark:border-input dark:bg-input/30 dark:active:bg-input/50",
          Platform.select({ web: "hover:bg-accent dark:hover:bg-input/50" }),
        ),
        ghost: cn(
          "active:bg-accent dark:active:bg-accent/50",
          Platform.select({ web: "hover:bg-accent dark:hover:bg-accent/50" }),
        ),
        link: "",
        destructive: cn(
          "bg-destructive shadow-sm shadow-black/5 active:bg-destructive/90",
          Platform.select({
            web: "hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
          }),
        ),
      },
      size: {
        default: cn(
          "h-9 px-4 py-2",
          Platform.select({ web: "has-[>svg]:px-3" }),
        ),
        xs: cn(
          "h-6 gap-1 rounded-md px-2",
          Platform.select({ web: "has-[>svg]:px-1.5" }),
        ),
        sm: cn(
          "h-8 gap-1.5 rounded-md px-3",
          Platform.select({ web: "has-[>svg]:px-2.5" }),
        ),
        lg: cn(
          "h-10 rounded-md px-6",
          Platform.select({ web: "has-[>svg]:px-4" }),
        ),
        icon: "size-9",
        "icon-xs": "size-6 rounded-md",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

const buttonTextVariants = cva(
  cn(
    "text-sm font-medium text-foreground",
    Platform.select({ web: "pointer-events-none transition-colors" }),
  ),
  {
    variants: {
      variant: {
        default: "text-primary-foreground",
        secondary: "text-secondary-foreground",
        outline: cn(
          "group-active:text-accent-foreground",
          Platform.select({ web: "group-hover:text-accent-foreground" }),
        ),
        ghost: cn(
          "group-active:text-accent-foreground",
          Platform.select({ web: "group-hover:text-accent-foreground" }),
        ),
        link: cn(
          "text-primary group-active:underline",
          Platform.select({ web: "underline-offset-4 group-hover:underline" }),
        ),
        destructive: "text-destructive-foreground",
      },
      size: {
        default: "",
        xs: "text-xs",
        sm: "",
        lg: "",
        icon: "",
        "icon-xs": "text-xs",
        "icon-sm": "",
        "icon-lg": "",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>["size"]>;

const MIN_TOUCH_TARGET = 44;

const VISUAL_HEIGHT: Record<ButtonSize, number> = {
  default: 36,
  xs: 24,
  sm: 32,
  lg: 40,
  icon: 36,
  "icon-xs": 24,
  "icon-sm": 32,
  "icon-lg": 40,
};

function touchTargetHitSlop(size: ButtonSize): Insets {
  const slop = Math.max(0, (MIN_TOUCH_TARGET - VISUAL_HEIGHT[size]) / 2);
  return { top: slop, bottom: slop, left: slop, right: slop };
}

type ButtonPart = "spinner";

type ButtonProps = ComponentProps<typeof Pressable> &
  RefAttributes<View> &
  VariantProps<typeof buttonVariants> & {
    loading?: boolean;
    /** Accessible name of the loading spinner. */
    loadingLabel?: string;
    classes?: Partial<Record<ButtonPart, string>>;
  };

function Button({
  className,
  classes,
  variant,
  size,
  loading = false,
  loadingLabel = "Loading",
  disabled,
  hitSlop,
  children,
  "aria-busy": ariaBusy,
  ...props
}: ButtonProps) {
  const isDisabled = Boolean(disabled) || loading;
  const isBusy = loading || Boolean(ariaBusy);
  const spinner = loading ? (
    <Spinner className={classes?.spinner} aria-label={loadingLabel} />
  ) : null;

  return (
    <TextClassContext.Provider value={buttonTextVariants({ variant, size })}>
      <Pressable
        role="button"
        className={cn(
          isDisabled && "opacity-50",
          buttonVariants({ variant, size }),
          className,
        )}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={isBusy}
        hitSlop={hitSlop ?? touchTargetHitSlop(size ?? "default")}
        {...props}
      >
        {typeof children === "function" ? (
          (state) => (
            <>
              {spinner}
              {children(state)}
            </>
          )
        ) : (
          <>
            {spinner}
            {children}
          </>
        )}
      </Pressable>
    </TextClassContext.Provider>
  );
}

export { Button, buttonTextVariants, buttonVariants };
export type { ButtonProps };
