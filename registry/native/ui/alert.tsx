import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react-native";
import {
  createContext,
  useContext,
  type ComponentProps,
  type RefAttributes,
} from "react";
import { View } from "react-native";

import { Icon } from "@/components/ui/icon";
import { Text, TextClassContext } from "@/components/ui/text";
import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative w-full rounded-lg border bg-card px-4 pb-2 pt-3.5",
  {
    variants: {
      variant: {
        default: "border-border",
        destructive: "border-destructive/50",
        success: "border-success/50",
        warning: "border-warning",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

const alertTextVariants = cva("text-sm", {
  variants: {
    variant: {
      default: "text-card-foreground",
      destructive: "text-destructive",
      success: "text-success",
      // Amber text on a light card fails AA, so warning colours only the border and icon.
      warning: "text-card-foreground",
    },
  },
  defaultVariants: { variant: "default" },
});

type AlertVariant = NonNullable<VariantProps<typeof alertVariants>["variant"]>;

const AlertVariantContext = createContext<AlertVariant>("default");

type AlertPart = "icon";

type AlertProps = ComponentProps<typeof View> &
  RefAttributes<View> &
  VariantProps<typeof alertVariants> & {
    icon?: LucideIcon;
    classes?: Partial<Record<AlertPart, string>>;
  };

function Alert({
  className,
  classes,
  variant,
  icon,
  children,
  ...props
}: AlertProps) {
  return (
    <AlertVariantContext.Provider value={variant ?? "default"}>
      <TextClassContext.Provider value={alertTextVariants({ variant })}>
        <View
          role="alert"
          className={cn(alertVariants({ variant }), icon && "pl-10", className)}
          {...props}
        >
          {icon ? (
            <View className="absolute left-3.5 top-3">
              <Icon
                as={icon}
                className={cn(
                  "size-4",
                  variant === "warning" && "text-warning",
                  classes?.icon,
                )}
              />
            </View>
          ) : null}
          {children}
        </View>
      </TextClassContext.Provider>
    </AlertVariantContext.Provider>
  );
}

function AlertTitle({ className, ...props }: ComponentProps<typeof Text>) {
  return (
    <Text
      className={cn(
        "mb-1 min-h-4 font-medium leading-none tracking-tight",
        className,
      )}
      {...props}
    />
  );
}

function AlertDescription({
  className,
  ...props
}: ComponentProps<typeof Text>) {
  const variant = useContext(AlertVariantContext);

  return (
    <Text
      className={cn(
        "pb-1.5 text-sm leading-relaxed",
        variant === "default"
          ? "text-muted-foreground"
          : variant !== "warning" && "opacity-90",
        className,
      )}
      {...props}
    />
  );
}

export { Alert, AlertDescription, AlertTitle, alertVariants };
export type { AlertProps };
