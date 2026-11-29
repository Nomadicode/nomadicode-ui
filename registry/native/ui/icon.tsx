import type { LucideIcon, LucideProps } from "lucide-react-native";
import { cssInterop } from "nativewind";
import { useContext } from "react";

import { TextClassContext } from "@/components/ui/text";
import { cn } from "@/lib/utils";

type IconProps = LucideProps & { as: LucideIcon; className?: string };

function IconImpl({ as: IconComponent, ...props }: IconProps) {
  return <IconComponent {...props} />;
}

cssInterop(IconImpl, {
  className: {
    target: "style",
    nativeStyleToProp: { height: "size", width: "size" },
  },
});

/** Renders a lucide icon coloured like the surrounding text. Decorative unless `aria-hidden={false}` and a label are passed. */
function Icon({
  as,
  className,
  size = 16,
  "aria-hidden": ariaHidden = true,
  ...props
}: IconProps) {
  const textClass = useContext(TextClassContext);

  return (
    <IconImpl
      as={as}
      className={cn("text-foreground", textClass, className)}
      size={size}
      aria-hidden={ariaHidden}
      {...props}
    />
  );
}

export { Icon };
export type { IconProps };
