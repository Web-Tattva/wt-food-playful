import type { ColorPresetName } from "./presets";

/**
 * Design tokens: the single source of the visual identity.
 *
 * tokensToCss(preset) turns these into CSS custom properties (:root and .dark) that
 * are inlined in <head> by the root layout. Tailwind utilities (bg-primary, rounded-lg,
 * shadow-md, font-heading, py-section, max-w-site...) read those variables via
 * the @theme block in src/app/globals.css.
 *
 * Colour presets live in COLOR_PRESETS below (selected in content/site.json -> theme.colorPreset).
 * Font pairings live in ./font-pairings/ and are selected in ./fonts.ts.
 */

type ColorScale = {
  background: string;
  foreground: string;
  card: string;
  "card-foreground": string;
  popover: string;
  "popover-foreground": string;
  primary: string;
  "primary-foreground": string;
  secondary: string;
  "secondary-foreground": string;
  muted: string;
  "muted-foreground": string;
  accent: string;
  "accent-foreground": string;
  destructive: string;
  "destructive-foreground": string;
  success: string;
  border: string;
  input: string;
  ring: string;
  /** Brand highlight used for eyebrows, stars, small accents. */
  highlight: string;
  /** Subtle tinted surface for alternating sections. */
  surface: string;
  /** WhatsApp button background + text/icon colour (keep 4.5:1 contrast: white text sits on it). */
  whatsapp: string;
  "whatsapp-foreground": string;
};

type AccentKeys =
  | "primary"
  | "primary-foreground"
  | "secondary"
  | "secondary-foreground"
  | "accent"
  | "accent-foreground"
  | "ring"
  | "highlight"
  | "surface";

export type ColorPreset = {
  light: Pick<ColorScale, AccentKeys>;
  dark: Pick<ColorScale, AccentKeys>;
  og: Tokens["og"];
};

export type Tokens = {
  colors: { light: ColorScale; dark: ColorScale };
  radius: string;
  shadow: { light: Record<"sm" | "md" | "lg", string>; dark: Record<"sm" | "md" | "lg", string> };
  spacing: {
    /** Tailwind spacing unit (p-1 = 1 unit). */
    unit: string;
    /** Vertical padding of a default <Section>. */
    section: string;
    /** Vertical padding of a compact <Section size="sm">. */
    sectionSm: string;
    /** Max width of <Container>. */
    container: string;
    /** Horizontal padding of <Container>. */
    gutter: string;
    /** Height of the sticky header (used for scroll offsets). */
    header: string;
  };
  /** Social share image colours (hex/rgb only: the OG renderer has no oklch support). */
  og: { from: string; to: string; text: string };
  motion: {
    durationFast: string;
    durationBase: string;
    easing: string;
  };
};

export const COLOR_PRESETS: Record<ColorPresetName, ColorPreset> = {
  /** Warm Berry Jam & Buttercream (default for bakeries, patisseries, dessert cafes). */
  berry: {
    light: {
      primary: "oklch(0.51 0.2 355)",
      "primary-foreground": "oklch(0.99 0.005 85)",
      secondary: "oklch(0.94 0.055 85)",
      "secondary-foreground": "oklch(0.28 0.05 45)",
      accent: "oklch(0.94 0.045 350)",
      "accent-foreground": "oklch(0.32 0.1 355)",
      ring: "oklch(0.56 0.2 355)",
      highlight: "oklch(0.51 0.2 355)",
      surface: "oklch(0.97 0.016 70)",
    },
    dark: {
      primary: "oklch(0.75 0.16 355)",
      "primary-foreground": "oklch(0.2 0.04 355)",
      secondary: "oklch(0.29 0.045 65)",
      "secondary-foreground": "oklch(0.96 0.01 80)",
      accent: "oklch(0.31 0.06 355)",
      "accent-foreground": "oklch(0.96 0.01 355)",
      ring: "oklch(0.75 0.16 355)",
      highlight: "oklch(0.8 0.14 355)",
      surface: "oklch(0.21 0.024 45)",
    },
    og: { from: "#9d174d", to: "#db2777", text: "#fffbeb" },
  },
  /** Matcha & Honey (cafes, juice bars, organic produce, pet cafes). */
  matcha: {
    light: {
      primary: "oklch(0.47 0.14 148)",
      "primary-foreground": "oklch(0.99 0.005 95)",
      secondary: "oklch(0.94 0.06 90)",
      "secondary-foreground": "oklch(0.26 0.05 145)",
      accent: "oklch(0.94 0.04 148)",
      "accent-foreground": "oklch(0.26 0.08 148)",
      ring: "oklch(0.52 0.14 148)",
      highlight: "oklch(0.47 0.14 148)",
      surface: "oklch(0.97 0.014 135)",
    },
    dark: {
      primary: "oklch(0.73 0.14 148)",
      "primary-foreground": "oklch(0.18 0.04 148)",
      secondary: "oklch(0.29 0.04 95)",
      "secondary-foreground": "oklch(0.96 0.01 120)",
      accent: "oklch(0.29 0.05 148)",
      "accent-foreground": "oklch(0.96 0.01 148)",
      ring: "oklch(0.73 0.14 148)",
      highlight: "oklch(0.78 0.13 148)",
      surface: "oklch(0.21 0.022 145)",
    },
    og: { from: "#166534", to: "#15803d", text: "#fefce8" },
  },
  /** Sunny Tangerine & Cocoa (food trucks, caterers, retail & local shops). */
  citrus: {
    light: {
      primary: "oklch(0.54 0.18 38)",
      "primary-foreground": "oklch(0.99 0.005 80)",
      secondary: "oklch(0.94 0.055 82)",
      "secondary-foreground": "oklch(0.27 0.05 42)",
      accent: "oklch(0.94 0.05 45)",
      "accent-foreground": "oklch(0.32 0.1 38)",
      ring: "oklch(0.58 0.18 38)",
      highlight: "oklch(0.54 0.18 38)",
      surface: "oklch(0.972 0.015 65)",
    },
    dark: {
      primary: "oklch(0.75 0.16 42)",
      "primary-foreground": "oklch(0.2 0.04 42)",
      secondary: "oklch(0.29 0.045 65)",
      "secondary-foreground": "oklch(0.96 0.01 75)",
      accent: "oklch(0.31 0.06 42)",
      "accent-foreground": "oklch(0.96 0.01 42)",
      ring: "oklch(0.75 0.16 42)",
      highlight: "oklch(0.8 0.14 48)",
      surface: "oklch(0.21 0.024 45)",
    },
    og: { from: "#9a3412", to: "#ea580c", text: "#fffbeb" },
  },
};

export const tokens: Tokens = {
  colors: {
    light: {
      background: "oklch(0.992 0.006 80)",
      foreground: "oklch(0.24 0.035 45)",
      card: "oklch(1 0 0)",
      "card-foreground": "oklch(0.24 0.035 45)",
      popover: "oklch(1 0 0)",
      "popover-foreground": "oklch(0.24 0.035 45)",
      ...COLOR_PRESETS.berry.light,
      muted: "oklch(0.96 0.012 75)",
      "muted-foreground": "oklch(0.46 0.035 45)",
      destructive: "oklch(0.55 0.21 25)",
      "destructive-foreground": "oklch(0.99 0 0)",
      success: "oklch(0.5 0.14 148)",
      border: "oklch(0.9 0.018 70)",
      input: "oklch(0.87 0.02 70)",
      whatsapp: "oklch(0.49 0.14 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
    dark: {
      background: "oklch(0.18 0.02 45)",
      foreground: "oklch(0.96 0.01 80)",
      card: "oklch(0.22 0.024 45)",
      "card-foreground": "oklch(0.96 0.01 80)",
      popover: "oklch(0.22 0.024 45)",
      "popover-foreground": "oklch(0.96 0.01 80)",
      ...COLOR_PRESETS.berry.dark,
      muted: "oklch(0.26 0.024 45)",
      "muted-foreground": "oklch(0.76 0.02 75)",
      destructive: "oklch(0.7 0.19 22)",
      "destructive-foreground": "oklch(0.2 0.04 45)",
      success: "oklch(0.72 0.15 148)",
      border: "oklch(1 0 0 / 0.12)",
      input: "oklch(1 0 0 / 0.18)",
      whatsapp: "oklch(0.49 0.14 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
  },
  radius: "1.125rem",
  shadow: {
    light: {
      sm: "0 2px 4px 0 oklch(0.24 0.04 45 / 0.06)",
      md: "0 6px 16px -3px oklch(0.24 0.04 45 / 0.09), 0 2px 6px -2px oklch(0.24 0.04 45 / 0.05)",
      lg: "0 18px 42px -8px oklch(0.24 0.04 45 / 0.14), 0 6px 12px -4px oklch(0.24 0.04 45 / 0.06)",
    },
    dark: {
      sm: "0 2px 4px 0 oklch(0 0 0 / 0.3)",
      md: "0 6px 16px -3px oklch(0 0 0 / 0.45)",
      lg: "0 18px 42px -8px oklch(0 0 0 / 0.55)",
    },
  },
  spacing: {
    unit: "0.25rem",
    section: "clamp(3.25rem, 7vw, 5.5rem)",
    sectionSm: "clamp(2.25rem, 5vw, 3.75rem)",
    container: "76rem",
    gutter: "clamp(1rem, 4vw, 2rem)",
    header: "4.25rem",
  },
  og: COLOR_PRESETS.berry.og,
  motion: {
    durationFast: "150ms",
    durationBase: "320ms",
    easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  },
};

export function tokensForPreset(preset: ColorPresetName = "berry"): Tokens {
  const p = COLOR_PRESETS[preset];
  return {
    ...tokens,
    colors: {
      light: { ...tokens.colors.light, ...p.light },
      dark: { ...tokens.colors.dark, ...p.dark },
    },
    og: p.og,
  };
}

function declarations(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([name, value]) => `--${name}:${value};`)
    .join("");
}

/** Serialise tokens to CSS custom properties for :root (light) and .dark. */
export function tokensToCss(preset: ColorPresetName = "berry"): string {
  const t = tokensForPreset(preset);
  const shared = {
    radius: t.radius,
    "wt-spacing": t.spacing.unit,
    "wt-section": t.spacing.section,
    "wt-section-sm": t.spacing.sectionSm,
    "wt-container": t.spacing.container,
    "wt-gutter": t.spacing.gutter,
    "wt-header": t.spacing.header,
    "wt-duration-fast": t.motion.durationFast,
    "wt-duration-base": t.motion.durationBase,
    "wt-easing": t.motion.easing,
  };
  const shadows = (s: Tokens["shadow"]["light"]) => ({
    "wt-shadow-sm": s.sm,
    "wt-shadow-md": s.md,
    "wt-shadow-lg": s.lg,
  });

  return (
    `:root{color-scheme:light;${declarations({ ...shared, ...t.colors.light, ...shadows(t.shadow.light) })}}` +
    `.dark{color-scheme:dark;${declarations({ ...t.colors.dark, ...shadows(t.shadow.dark) })}}`
  );
}
