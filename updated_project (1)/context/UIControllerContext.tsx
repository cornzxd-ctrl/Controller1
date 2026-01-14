"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";

/* =========================================================
   UI Controller (Remote) — Source of truth for "design tokens"

   This context powers:
   - /controller (remote control page)
   - /designer (preview)
   - any future on-screen controller overlay

   It is intentionally separate from context/UIContext.tsx
   which is primarily "builder step navigation + interaction".
========================================================= */

export type UILayoutMode = "simple" | "pro" | "compact" | "luxury";
export type UITheme = "light" | "dark" | "brand";
export type UIInteraction = "step-form" | "single" | "chat";

export type UIFontFamily = "inter" | "system" | "serif" | "mono";
export type UIShadow = "off" | "soft" | "strong";
export type UICardStyle = "filled" | "outlined";
export type UICardLayout = "single" | "grid2";

export type UIPreset = "clean" | "darkPro" | "brandBold";

export type UIControllerState = {
  // Modes
  layoutMode: UILayoutMode;
  theme: UITheme;
  interaction: UIInteraction;

  // Behavior
  animations: boolean;
  rememberSettings: boolean;

  // Navigation (used by controller + preview — not by builder routing)
  currentStep: number;

  // Design tokens
  screenBg: string;
  surfaceBg: string;
  textColor: string;
  mutedTextColor: string;
  accentColor: string;

  fontFamily: UIFontFamily;
  baseFontSize: number; // px
  headingScale: number;

  cardRadius: number; // px
  cardPadding: number; // px
  shadow: UIShadow;
  cardStyle: UICardStyle;
  cardLayout: UICardLayout;
};

const STORAGE_KEY = "ui-controller";

const defaultUI: UIControllerState = {
  layoutMode: "simple",
  theme: "light",
  interaction: "step-form",

  animations: true,
  rememberSettings: true,
  currentStep: 1,

  screenBg: "#f5f6f7",
  surfaceBg: "#ffffff",
  textColor: "#111827",
  mutedTextColor: "#6b7280",
  accentColor: "#2563eb",

  fontFamily: "inter",
  baseFontSize: 16,
  headingScale: 1.2,

  cardRadius: 16,
  cardPadding: 16,
  shadow: "soft",
  cardStyle: "filled",
  cardLayout: "single",
};

const presets: Record<UIPreset, Partial<UIControllerState>> = {
  clean: {
    theme: "light",
    layoutMode: "simple",
    screenBg: "#f5f6f7",
    surfaceBg: "#ffffff",
    textColor: "#111827",
    mutedTextColor: "#6b7280",
    accentColor: "#2563eb",
    fontFamily: "inter",
    baseFontSize: 16,
    headingScale: 1.2,
    cardRadius: 16,
    cardPadding: 16,
    shadow: "soft",
    cardStyle: "filled",
  },
  darkPro: {
    theme: "dark",
    layoutMode: "pro",
    screenBg: "#0b1220",
    surfaceBg: "#0f172a",
    textColor: "#e5e7eb",
    mutedTextColor: "#9ca3af",
    accentColor: "#60a5fa",
    fontFamily: "system",
    baseFontSize: 16,
    headingScale: 1.2,
    cardRadius: 14,
    cardPadding: 18,
    shadow: "strong",
    cardStyle: "outlined",
  },
  brandBold: {
    theme: "brand",
    layoutMode: "luxury",
    screenBg: "#0b1020",
    surfaceBg: "#0f1b3a",
    textColor: "#f8fafc",
    mutedTextColor: "#cbd5e1",
    accentColor: "#ec4899",
    fontFamily: "inter",
    baseFontSize: 17,
    headingScale: 1.25,
    cardRadius: 22,
    cardPadding: 20,
    shadow: "strong",
    cardStyle: "filled",
  },
};

type UIControllerContextType = {
  ui: UIControllerState;
  updateUI: (patch: Partial<UIControllerState>) => void;

  // convenience setters
  setTheme: (theme: UITheme) => void;
  setLayoutMode: (mode: UILayoutMode) => void;
  setInteraction: (mode: UIInteraction) => void;
  setAnimations: (on: boolean) => void;
  setRememberSettings: (on: boolean) => void;
  setCurrentStep: (step: number) => void;

  applyPreset: (preset: UIPreset) => void;
  reset: () => void;
};

const UIControllerContext = createContext<UIControllerContextType | null>(null);

function clampNumber(n: any, fallback: number, min?: number, max?: number) {
  const v = typeof n === "number" && Number.isFinite(n) ? n : fallback;
  if (typeof min === "number" && v < min) return min;
  if (typeof max === "number" && v > max) return max;
  return v;
}

function safeParseUI(raw: string | null): UIControllerState | null {
  if (!raw) return null;
  try {
    const p = JSON.parse(raw);

    const next: UIControllerState = {
      layoutMode: p.layoutMode ?? defaultUI.layoutMode,
      theme: p.theme ?? defaultUI.theme,
      interaction: p.interaction ?? defaultUI.interaction,

      animations: typeof p.animations === "boolean" ? p.animations : defaultUI.animations,
      rememberSettings:
        typeof p.rememberSettings === "boolean" ? p.rememberSettings : defaultUI.rememberSettings,
      currentStep: clampNumber(p.currentStep, defaultUI.currentStep, 1, 999),

      screenBg: typeof p.screenBg === "string" ? p.screenBg : defaultUI.screenBg,
      surfaceBg: typeof p.surfaceBg === "string" ? p.surfaceBg : defaultUI.surfaceBg,
      textColor: typeof p.textColor === "string" ? p.textColor : defaultUI.textColor,
      mutedTextColor:
        typeof p.mutedTextColor === "string" ? p.mutedTextColor : defaultUI.mutedTextColor,
      accentColor: typeof p.accentColor === "string" ? p.accentColor : defaultUI.accentColor,

      fontFamily: p.fontFamily ?? defaultUI.fontFamily,
      baseFontSize: clampNumber(p.baseFontSize, defaultUI.baseFontSize, 12, 22),
      headingScale: clampNumber(p.headingScale, defaultUI.headingScale, 1.0, 1.4),

      cardRadius: clampNumber(p.cardRadius, defaultUI.cardRadius, 0, 32),
      cardPadding: clampNumber(p.cardPadding, defaultUI.cardPadding, 8, 28),
      shadow: p.shadow ?? defaultUI.shadow,
      cardStyle: p.cardStyle ?? defaultUI.cardStyle,
      cardLayout: p.cardLayout ?? defaultUI.cardLayout,
    };

    return next;
  } catch {
    return null;
  }
}

function applyTokensToRoot(ui: UIControllerState) {
  // Expose “qq” vars globally so the *real app UI* can opt into them.
  const root = document.documentElement;
  root.style.setProperty("--qq-screen", ui.screenBg);
  root.style.setProperty("--qq-surface", ui.surfaceBg);
  root.style.setProperty("--qq-text", ui.textColor);
  root.style.setProperty("--qq-muted", ui.mutedTextColor);
  root.style.setProperty("--qq-accent", ui.accentColor);
  root.style.setProperty("--qq-radius", `${ui.cardRadius}px`);
  root.style.setProperty("--qq-pad", `${ui.cardPadding}px`);
  root.style.setProperty("--qq-base", `${ui.baseFontSize}px`);
  root.style.setProperty("--qq-hscale", String(ui.headingScale));

  const fontFamilyCss =
    ui.fontFamily === "system"
      ? "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif"
      : ui.fontFamily === "serif"
      ? "ui-serif, Georgia, Cambria, Times New Roman, serif"
      : ui.fontFamily === "mono"
      ? "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
      : "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif";

  root.style.setProperty("--qq-font", fontFamilyCss);
}

export function UIControllerProvider({ children }: { children: ReactNode }) {
  const [ui, setUI] = useState<UIControllerState>(defaultUI);

  // Load saved settings
  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = safeParseUI(localStorage.getItem(STORAGE_KEY));
    if (saved) setUI(saved);
  }, []);

  // Persist + apply CSS vars
  useEffect(() => {
    if (typeof window === "undefined") return;

    applyTokensToRoot(ui);

    if (ui.rememberSettings) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ui));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [ui]);

  const updateUI = (patch: Partial<UIControllerState>) => {
    setUI((prev) => ({ ...prev, ...patch }));
  };

  const setTheme = (theme: UITheme) => updateUI({ theme });
  const setLayoutMode = (layoutMode: UILayoutMode) => updateUI({ layoutMode });
  const setInteraction = (interaction: UIInteraction) => updateUI({ interaction });
  const setAnimations = (animations: boolean) => updateUI({ animations });
  const setRememberSettings = (rememberSettings: boolean) => updateUI({ rememberSettings });
  const setCurrentStep = (currentStep: number) => updateUI({ currentStep });

  const applyPreset = (preset: UIPreset) => {
    const patch = presets[preset] ?? {};
    updateUI(patch);
  };

  const reset = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
    setUI(defaultUI);
  };

  const value = useMemo<UIControllerContextType>(
    () => ({
      ui,
      updateUI,
      setTheme,
      setLayoutMode,
      setInteraction,
      setAnimations,
      setRememberSettings,
      setCurrentStep,
      applyPreset,
      reset,
    }),
    [ui]
  );

  return <UIControllerContext.Provider value={value}>{children}</UIControllerContext.Provider>;
}

export function useUIController() {
  const ctx = useContext(UIControllerContext);
  if (!ctx) throw new Error("useUIController must be used within UIControllerProvider");
  return ctx;
}
