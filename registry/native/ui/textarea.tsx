import type { ComponentProps, RefAttributes } from "react";
import { Platform, TextInput } from "react-native";

import { cn } from "@/lib/utils";

type TextareaProps = ComponentProps<typeof TextInput> &
  RefAttributes<TextInput> & { "aria-invalid"?: boolean };

function Textarea({
  className,
  multiline = true,
  // Web: initial height in rows. Native: maximum rows before scrolling.
  numberOfLines = Platform.select({ web: 2, native: 8 }),
  "aria-invalid": ariaInvalid,
  ...props
}: TextareaProps) {
  return (
    <TextInput
      className={cn(
        "flex min-h-16 w-full flex-row rounded-md border border-input bg-transparent px-3 py-2 text-base text-foreground shadow-sm shadow-black/5 dark:bg-input/30 md:text-sm",
        Platform.select({
          web: "field-sizing-content resize-y outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
          native: "placeholder:text-muted-foreground",
        }),
        ariaInvalid && "border-destructive",
        props.editable === false && "opacity-50",
        className,
      )}
      multiline={multiline}
      numberOfLines={numberOfLines}
      textAlignVertical="top"
      {...(Platform.OS === "web" ? { "aria-invalid": ariaInvalid } : null)}
      {...props}
    />
  );
}

export { Textarea };
export type { TextareaProps };
