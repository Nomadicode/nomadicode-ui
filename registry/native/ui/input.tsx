import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, RefAttributes } from "react";
import { Platform, TextInput } from "react-native";

import { cn } from "@/lib/utils";

const inputVariants = cva(
  cn(
    "flex w-full min-w-0 flex-row items-center rounded-md border border-input bg-background px-3 py-1 text-base leading-5 text-foreground shadow-sm shadow-black/5 dark:bg-input/30",
    Platform.select({
      web: cn(
        "outline-none transition-[color,box-shadow] selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground md:text-sm",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
      ),
      native: "placeholder:text-muted-foreground",
    }),
  ),
  {
    variants: {
      size: {
        default: "h-9",
        sm: "h-8 text-sm",
        lg: "h-10",
      },
    },
    defaultVariants: { size: "default" },
  },
);

type InputProps = ComponentProps<typeof TextInput> &
  RefAttributes<TextInput> &
  VariantProps<typeof inputVariants> & { "aria-invalid"?: boolean };

function Input({
  className,
  size,
  "aria-invalid": ariaInvalid,
  ...props
}: InputProps) {
  return (
    <TextInput
      className={cn(
        inputVariants({ size }),
        ariaInvalid && "border-destructive",
        props.editable === false &&
          cn(
            "opacity-50",
            Platform.select({
              web: "disabled:pointer-events-none disabled:cursor-not-allowed",
            }),
          ),
        className,
      )}
      {...(Platform.OS === "web" ? { "aria-invalid": ariaInvalid } : null)}
      {...props}
    />
  );
}

export { Input, inputVariants };
export type { InputProps };
