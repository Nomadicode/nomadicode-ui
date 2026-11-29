import { cssInterop, useColorScheme } from "nativewind";
import type { ComponentProps } from "react";
import { Toaster as SonnerToaster, toast } from "sonner-native";

import { cn } from "@/lib/utils";

type ToasterPart =
  "toast" | "title" | "description" | "actionButton" | "cancelButton";

type ToasterClassNameProps = {
  toastClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  actionButtonClassName?: string;
  actionButtonTextClassName?: string;
  cancelButtonClassName?: string;
  cancelButtonTextClassName?: string;
};

function SonnerToasterImpl(
  props: ComponentProps<typeof SonnerToaster> & ToasterClassNameProps,
) {
  return <SonnerToaster {...props} />;
}

// sonner-native takes style objects; NativeWind resolves the token classes into them (and re-resolves on scheme change).
cssInterop(SonnerToasterImpl, {
  toastClassName: { target: "toastOptions.style" },
  titleClassName: { target: "toastOptions.titleStyle" },
  descriptionClassName: { target: "toastOptions.descriptionStyle" },
  actionButtonClassName: { target: "toastOptions.actionButtonStyle" },
  actionButtonTextClassName: { target: "toastOptions.actionButtonTextStyle" },
  cancelButtonClassName: { target: "toastOptions.cancelButtonStyle" },
  cancelButtonTextClassName: { target: "toastOptions.cancelButtonTextStyle" },
});

type ToasterProps = Omit<ComponentProps<typeof SonnerToaster>, "theme"> & {
  classes?: Partial<Record<ToasterPart, string>>;
};

/** Mount once near the app root (inside GestureHandlerRootView and SafeAreaProvider); follows the current colour scheme. */
function Toaster({ classes, ...props }: ToasterProps) {
  const { colorScheme } = useColorScheme();

  return (
    <SonnerToasterImpl
      theme={colorScheme ?? "light"}
      toastClassName={cn(
        "rounded-lg border border-border bg-popover",
        classes?.toast,
      )}
      titleClassName={cn(
        "text-sm font-semibold text-popover-foreground",
        classes?.title,
      )}
      descriptionClassName={cn(
        "text-sm text-muted-foreground",
        classes?.description,
      )}
      actionButtonClassName={cn("rounded-md bg-primary", classes?.actionButton)}
      actionButtonTextClassName="text-sm font-medium text-primary-foreground"
      cancelButtonClassName={cn(
        "rounded-md bg-secondary",
        classes?.cancelButton,
      )}
      cancelButtonTextClassName="text-sm font-medium text-secondary-foreground"
      {...props}
    />
  );
}

export { toast, Toaster };
export type { ToasterProps };
