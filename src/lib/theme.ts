/**
 * The site's two themes: `day` (shown as Light) and `night` (shown as Dark),
 * plus `auto`, which picks one by the clock.
 *
 * There were four until October 2026. Afternoon and Evening were warm
 * in-between themes for 12 to 4 PM and 4 to 8 PM. Rahul cut the set to light
 * and dark; their palettes and the steps to bring them back are in
 * docs/archive/themes.md. The internal names stay `day` and `night`, because
 * the CSS across the site already targets them.
 *
 * Auto keeps the light and dark split it always had: light from 5 AM to 4 PM
 * (the old day and afternoon), dark from 4 PM to 5 AM (evening and night).
 */
export const THEME_PREFERENCE_KEY = "theme-preference";
export const LEGACY_THEME_KEY = "theme";

export type ThemeName = "day" | "night";
export type ThemePreference = "auto" | ThemeName;

export const THEME_OPTIONS: ThemePreference[] = ["auto", "day", "night"];

export const THEME_LABELS: Record<ThemePreference, string> = {
  auto: "Auto",
  day: "Light",
  night: "Dark",
};

export const THEME_DESCRIPTIONS: Record<ThemeName, string> = {
  day: "Bright editorial",
  night: "Focused dark",
};

export const THEME_TIME_LABELS: Record<ThemeName, string> = {
  day: "5 AM-4 PM",
  night: "4 PM-5 AM",
};

export const THEME_META_COLORS: Record<ThemeName, string> = {
  day: "#F8F9FA",
  night: "#050505",
};

// The CSS custom properties each theme overrides. Mirrors the `[data-theme]`
// blocks in globals.css — kept here so the theme slider can interpolate between
// palettes on drag (CSS alone can't blend two variable sets continuously).
export const THEME_VARS = [
  "--bg-color",
  "--text-primary",
  "--text-secondary",
  "--border-color",
  "--accent",
  "--surface-color",
  "--stamp-perforation-edge",
] as const;

export type ThemeVar = (typeof THEME_VARS)[number];

export const THEME_PALETTES: Record<ThemeName, Record<ThemeVar, string>> = {
  day: {
    "--bg-color": "#F8F9FA",
    "--text-primary": "#111111",
    "--text-secondary": "#6B7280",
    "--border-color": "#E5E7EB",
    "--accent": "#0891B2",
    "--surface-color": "#FFFFFF",
    "--stamp-perforation-edge": "#D1D5DB",
  },
  night: {
    "--bg-color": "#0A0A0A",
    "--text-primary": "#F1F1F1",
    "--text-secondary": "#9CA3AF",
    "--border-color": "#2A2A2A",
    "--accent": "#22D3EE",
    "--surface-color": "#141414",
    "--stamp-perforation-edge": "#141414",
  },
};

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const int = parseInt(full, 16);
  return [(int >> 16) & 255, (int >> 8) & 255, int & 255];
}

// Blend two theme palettes by `t` (0 → from, 1 → to), returning ready-to-apply
// `--var: rgb(...)` strings. Plain RGB lerp — good enough for a smooth drag.
export function mixThemePalettes(
  from: ThemeName,
  to: ThemeName,
  t: number,
): Record<ThemeVar, string> {
  const clamped = t < 0 ? 0 : t > 1 ? 1 : t;
  const out = {} as Record<ThemeVar, string>;
  for (const key of THEME_VARS) {
    const a = hexToRgb(THEME_PALETTES[from][key]);
    const b = hexToRgb(THEME_PALETTES[to][key]);
    const r = Math.round(a[0] + (b[0] - a[0]) * clamped);
    const g = Math.round(a[1] + (b[1] - a[1]) * clamped);
    const bl = Math.round(a[2] + (b[2] - a[2]) * clamped);
    out[key] = `rgb(${r}, ${g}, ${bl})`;
  }
  return out;
}

export const THEME_SWATCHES: Record<ThemeName, string> = {
  day: "#E11D48",
  night: "#F43F5E",
};

export function getThemeForHour(hour = new Date().getHours()): ThemeName {
  return hour >= 5 && hour < 16 ? "day" : "night";
}

export function normalizeThemePreference(value: string | null): ThemePreference {
  if (value === "auto" || value === "day" || value === "night") {
    return value;
  }
  /* Legacy values, and the two archived themes: a visitor who picked one of
     them gets the side of the split it belonged to. */
  if (value === "light" || value === "afternoon") return "day";
  if (value === "dark" || value === "evening") return "night";
  return "auto";
}

export function resolveThemePreference(preference: ThemePreference, date = new Date()): ThemeName {
  return preference === "auto" ? getThemeForHour(date.getHours()) : preference;
}

export function isDarkLikeTheme(theme: string | null) {
  return theme === "night" || theme === "dark";
}

export function applyDocumentTheme(theme: ThemeName) {
  if (typeof document === "undefined") return;

  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.style.colorScheme = isDarkLikeTheme(theme) ? "dark" : "light";

  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  meta?.setAttribute("content", THEME_META_COLORS[theme]);
}
