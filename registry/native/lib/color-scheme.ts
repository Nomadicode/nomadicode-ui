import AsyncStorage from "@react-native-async-storage/async-storage";

export const COLOR_SCHEMES = ["light", "dark", "system"] as const;

export type ColorScheme = (typeof COLOR_SCHEMES)[number];

export type ResolvedColorScheme = Exclude<ColorScheme, "system">;

export const COLOR_SCHEME_STORAGE_KEY = "color-scheme";

export function isColorScheme(value: unknown): value is ColorScheme {
  return COLOR_SCHEMES.includes(value as ColorScheme);
}

export function resolveColorScheme(
  colorScheme: ColorScheme,
  systemColorScheme: ResolvedColorScheme,
): ResolvedColorScheme {
  return colorScheme === "system" ? systemColorScheme : colorScheme;
}

export async function readStoredColorScheme(): Promise<ColorScheme | null> {
  try {
    const stored = await AsyncStorage.getItem(COLOR_SCHEME_STORAGE_KEY);
    return isColorScheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

export async function storeColorScheme(
  colorScheme: ColorScheme,
): Promise<void> {
  try {
    await AsyncStorage.setItem(COLOR_SCHEME_STORAGE_KEY, colorScheme);
  } catch {
    // Persistence is best effort; the in-memory choice still applies.
  }
}

/**
 * Web only: inline this in <head> (Expo Router `+html.tsx`) so the stored scheme is applied before first paint.
 * AsyncStorage on web is localStorage with the raw value under the same key.
 */
export const COLOR_SCHEME_SCRIPT = `(function(){try{var s=localStorage.getItem(${JSON.stringify(
  COLOR_SCHEME_STORAGE_KEY,
)});var d=s==="dark"||(s!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;
