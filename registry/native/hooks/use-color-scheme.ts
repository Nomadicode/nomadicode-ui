import { useContext } from "react";

import {
  ColorSchemeContext,
  type ColorSchemeContextValue,
} from "@/components/ui/color-scheme-provider";

export function useColorScheme(): ColorSchemeContextValue {
  const context = useContext(ColorSchemeContext);
  if (!context) {
    throw new Error("useColorScheme must be used within a ColorSchemeProvider");
  }
  return context;
}
