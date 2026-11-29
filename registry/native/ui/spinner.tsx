import { useContext, type ComponentProps } from "react";
import { ActivityIndicator, Platform } from "react-native";

import { TextClassContext } from "@/components/ui/text";
import { cn } from "@/lib/utils";

// Native gets its colour from the className via NativeWind; web draws an SVG that can follow CSS `color`.
const WEB_COLOR = Platform.OS === "web" ? { color: "currentColor" } : {};

type SpinnerProps = Omit<ComponentProps<typeof ActivityIndicator>, "color"> & {
  "aria-label"?: string;
};

/** ActivityIndicator coloured from the surrounding text class (TextClassContext), or `className`. */
function Spinner({
  className,
  "aria-label": ariaLabel = "Loading",
  ...props
}: SpinnerProps) {
  const textClass = useContext(TextClassContext);

  return (
    <ActivityIndicator
      className={cn("text-foreground", textClass, className)}
      aria-label={ariaLabel}
      aria-busy
      {...WEB_COLOR}
      {...props}
    />
  );
}

export { Spinner };
export type { SpinnerProps };
