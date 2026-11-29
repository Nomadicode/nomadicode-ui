import type { ComponentProps, ReactNode, RefAttributes } from "react";
import { Platform, Pressable } from "react-native";
import Animated from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type AnimatedViewProps = ComponentProps<typeof Animated.View> &
  RefAttributes<typeof Animated.View> & { as?: "View" };

type AnimatedPressableProps = ComponentProps<typeof AnimatedPressable> &
  RefAttributes<typeof AnimatedPressable> & { as: "Pressable" };

/** Animates its children on native only; on web it renders them untouched (CSS handles motion there). */
function NativeOnlyAnimatedView(
  props: AnimatedViewProps | AnimatedPressableProps,
) {
  if (Platform.OS === "web") {
    return <>{props.children as ReactNode}</>;
  }
  if (props.as === "Pressable") {
    return <AnimatedPressable {...props} />;
  }
  return <Animated.View {...props} />;
}

export { NativeOnlyAnimatedView };
