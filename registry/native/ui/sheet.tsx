import * as DialogPrimitive from "@rn-primitives/dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react-native";
import { Fragment, type ComponentProps } from "react";
import { Platform, StyleSheet, View, type ViewProps } from "react-native";
import {
  FadeIn,
  FadeOut,
  ReduceMotion,
  SlideInDown,
  SlideInLeft,
  SlideInRight,
  SlideInUp,
  SlideOutDown,
  SlideOutLeft,
  SlideOutRight,
  SlideOutUp,
} from "react-native-reanimated";
import { FullWindowOverlay as RNFullWindowOverlay } from "react-native-screens";

import { Icon } from "@/components/ui/icon";
import { NativeOnlyAnimatedView } from "@/components/ui/native-only-animated-view";
import { TextClassContext } from "@/components/ui/text";
import { cn } from "@/lib/utils";

const Sheet = DialogPrimitive.Root;

const SheetTrigger = DialogPrimitive.Trigger;

const SheetPortal = DialogPrimitive.Portal;

const SheetClose = DialogPrimitive.Close;

const FullWindowOverlay =
  Platform.OS === "ios" ? RNFullWindowOverlay : Fragment;

const sheetVariants = cva(
  cn(
    "absolute z-50 flex flex-col gap-4 border-border bg-background shadow-lg shadow-black/5",
    Platform.select({
      web: "fixed animate-in duration-300 ease-in-out motion-reduce:animate-none",
    }),
  ),
  {
    variants: {
      side: {
        right: cn(
          "bottom-0 right-0 top-0 w-3/4 border-l pb-safe pr-safe pt-safe sm:max-w-sm",
          Platform.select({ web: "slide-in-from-right" }),
        ),
        left: cn(
          "bottom-0 left-0 top-0 w-3/4 border-r pb-safe pl-safe pt-safe sm:max-w-sm",
          Platform.select({ web: "slide-in-from-left" }),
        ),
        top: cn(
          "left-0 right-0 top-0 border-b pl-safe pr-safe pt-safe",
          Platform.select({ web: "slide-in-from-top" }),
        ),
        bottom: cn(
          "bottom-0 left-0 right-0 border-t pb-safe pl-safe pr-safe",
          Platform.select({ web: "slide-in-from-bottom" }),
        ),
      },
    },
    defaultVariants: { side: "right" },
  },
);

type SheetSide = NonNullable<VariantProps<typeof sheetVariants>["side"]>;

const ENTERING = {
  right: SlideInRight,
  left: SlideInLeft,
  top: SlideInUp,
  bottom: SlideInDown,
} as const;

const EXITING = {
  right: SlideOutRight,
  left: SlideOutLeft,
  top: SlideOutUp,
  bottom: SlideOutDown,
} as const;

function SheetOverlay({
  className,
  ...props
}: Omit<ComponentProps<typeof DialogPrimitive.Overlay>, "asChild">) {
  return (
    <DialogPrimitive.Overlay
      className={cn(
        "absolute bottom-0 left-0 right-0 top-0 bg-background/80",
        Platform.select({
          web: "fixed animate-in fade-in-0 backdrop-blur-sm motion-reduce:animate-none",
        }),
        className,
      )}
      {...props}
      asChild={Platform.OS !== "web"}
    >
      <NativeOnlyAnimatedView
        entering={FadeIn.duration(200).reduceMotion(ReduceMotion.System)}
        exiting={FadeOut.duration(150).reduceMotion(ReduceMotion.System)}
        as="Pressable"
      />
    </DialogPrimitive.Overlay>
  );
}

type SheetContentPart = "overlay" | "close";

type SheetContentProps = ComponentProps<typeof DialogPrimitive.Content> &
  VariantProps<typeof sheetVariants> & {
    portalHost?: string;
    showCloseButton?: boolean;
    closeLabel?: string;
    classes?: Partial<Record<SheetContentPart, string>>;
  };

function SheetContent({
  className,
  classes,
  side,
  portalHost,
  showCloseButton = true,
  closeLabel = "Close",
  children,
  ...props
}: SheetContentProps) {
  const resolvedSide: SheetSide = side ?? "right";

  return (
    <SheetPortal hostName={portalHost}>
      <FullWindowOverlay>
        <SheetOverlay className={classes?.overlay} />
        <NativeOnlyAnimatedView
          entering={ENTERING[resolvedSide]
            .duration(250)
            .reduceMotion(ReduceMotion.System)}
          exiting={EXITING[resolvedSide]
            .duration(200)
            .reduceMotion(ReduceMotion.System)}
          style={StyleSheet.absoluteFill}
          pointerEvents="box-none"
        >
          <TextClassContext.Provider value="text-foreground">
            <DialogPrimitive.Content
              className={cn(sheetVariants({ side: resolvedSide }), className)}
              {...props}
            >
              <>{children}</>
              {showCloseButton ? (
                <View className="absolute right-4 top-4 pr-safe pt-safe">
                  <DialogPrimitive.Close
                    className={cn(
                      "rounded-sm opacity-70 active:opacity-100",
                      Platform.select({
                        web: "ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                      }),
                      classes?.close,
                    )}
                    aria-label={closeLabel}
                    hitSlop={14}
                  >
                    <Icon
                      as={X}
                      className="size-4 shrink-0 text-accent-foreground web:pointer-events-none"
                    />
                  </DialogPrimitive.Close>
                </View>
              ) : null}
            </DialogPrimitive.Content>
          </TextClassContext.Provider>
        </NativeOnlyAnimatedView>
      </FullWindowOverlay>
    </SheetPortal>
  );
}

function SheetHeader({ className, ...props }: ViewProps) {
  return (
    <View className={cn("flex flex-col gap-1.5 p-4", className)} {...props} />
  );
}

function SheetFooter({ className, ...props }: ViewProps) {
  return (
    <View
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  );
}

function SheetTitle({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      className={cn("font-heading font-semibold text-foreground", className)}
      {...props}
    />
  );
}

function SheetDescription({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  sheetVariants,
};
export type { SheetContentProps };
