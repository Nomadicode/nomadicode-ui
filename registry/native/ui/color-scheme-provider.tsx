import {
  colorScheme as nativewindColorScheme,
  useColorScheme as useNativewindColorScheme,
} from "nativewind";
import {
  createContext,
  useCallback,
  useEffect,
  useEffectEvent,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Platform, useColorScheme as useSystemColorScheme } from "react-native";

import {
  readStoredColorScheme,
  resolveColorScheme,
  storeColorScheme,
  type ColorScheme,
  type ResolvedColorScheme,
} from "@/lib/color-scheme";

type ColorSchemeContextValue = {
  colorScheme: ColorScheme;
  resolvedColorScheme: ResolvedColorScheme;
  setColorScheme: (colorScheme: ColorScheme) => void;
};

const ColorSchemeContext = createContext<ColorSchemeContextValue | null>(null);

// Native lets the OS follow "system"; web CSS only knows the `.dark` class, so web always gets a resolved value.
function applyColorScheme(
  colorScheme: ColorScheme,
  systemColorScheme: ResolvedColorScheme,
) {
  nativewindColorScheme.set(
    Platform.OS === "web"
      ? resolveColorScheme(colorScheme, systemColorScheme)
      : colorScheme,
  );
}

type ColorSchemeProviderProps = {
  children?: ReactNode;
  defaultColorScheme?: ColorScheme;
  /** Called once the stored choice is applied, e.g. to hide the splash screen. */
  onRestored?: () => void;
};

function ColorSchemeProvider({
  children,
  defaultColorScheme = "system",
  onRestored,
}: ColorSchemeProviderProps) {
  const [colorScheme, setColorSchemeState] =
    useState<ColorScheme>(defaultColorScheme);
  const [isRestored, setIsRestored] = useState(false);
  const { colorScheme: nativewindResolved } = useNativewindColorScheme();
  const systemColorScheme: ResolvedColorScheme =
    useSystemColorScheme() === "dark" ? "dark" : "light";
  // Only web needs to re-apply when the OS scheme changes; native follows it by itself.
  const appliedSystemColorScheme =
    Platform.OS === "web" ? systemColorScheme : "light";
  const notifyRestored = useEffectEvent(() => onRestored?.());

  useEffect(() => {
    let isCancelled = false;

    readStoredColorScheme().then((stored) => {
      if (isCancelled) return;
      setColorSchemeState(stored ?? defaultColorScheme);
      setIsRestored(true);
    });

    return () => {
      isCancelled = true;
    };
  }, [defaultColorScheme]);

  useEffect(() => {
    if (isRestored) applyColorScheme(colorScheme, appliedSystemColorScheme);
  }, [isRestored, colorScheme, appliedSystemColorScheme]);

  useEffect(() => {
    if (isRestored) notifyRestored();
  }, [isRestored]);

  const setColorScheme = useCallback((next: ColorScheme) => {
    setColorSchemeState(next);
    setIsRestored(true);
    void storeColorScheme(next);
  }, []);

  const value = useMemo<ColorSchemeContextValue>(
    () => ({
      colorScheme,
      resolvedColorScheme:
        nativewindResolved ??
        resolveColorScheme(colorScheme, systemColorScheme),
      setColorScheme,
    }),
    [colorScheme, nativewindResolved, systemColorScheme, setColorScheme],
  );

  return (
    <ColorSchemeContext.Provider value={value}>
      {children}
    </ColorSchemeContext.Provider>
  );
}

export { ColorSchemeContext, ColorSchemeProvider };
export type { ColorSchemeContextValue, ColorSchemeProviderProps };
