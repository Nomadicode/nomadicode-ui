import { Monitor, Moon, Sun } from "lucide-react-native";

import { Button, type ButtonProps } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { useColorScheme } from "@/hooks/use-color-scheme";
import {
  COLOR_SCHEMES,
  isColorScheme,
  type ColorScheme,
} from "@/lib/color-scheme";

type ColorSchemeToggleLabels = Record<"toggle" | ColorScheme, string>;

type ColorSchemeToggleProps = Omit<ButtonProps, "children"> & {
  labels: ColorSchemeToggleLabels;
};

const SCHEME_ICON = { light: Sun, dark: Moon, system: Monitor } as const;

function ColorSchemeToggle({
  labels,
  variant = "ghost",
  size = "icon",
  ...props
}: ColorSchemeToggleProps) {
  const { colorScheme, resolvedColorScheme, setColorScheme } = useColorScheme();

  function handleValueChange(value: string | undefined) {
    if (isColorScheme(value)) setColorScheme(value);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={variant}
          size={size}
          aria-label={labels.toggle}
          {...props}
        >
          <Icon as={resolvedColorScheme === "dark" ? Moon : Sun} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-36">
        <DropdownMenuRadioGroup
          value={colorScheme}
          onValueChange={handleValueChange}
        >
          {COLOR_SCHEMES.map((scheme) => (
            <DropdownMenuRadioItem key={scheme} value={scheme} closeOnPress>
              <Icon as={SCHEME_ICON[scheme]} />
              <Text>{labels[scheme]}</Text>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { ColorSchemeToggle };
export type { ColorSchemeToggleLabels, ColorSchemeToggleProps };
