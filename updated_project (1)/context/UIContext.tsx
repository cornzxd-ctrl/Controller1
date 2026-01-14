// context/UIContext.tsx
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";

/* ================================
   Types
================================ */

export type UIControllerState = {
  layoutMode: "simple" | "pro" | "compact" | "luxury";
  theme: "light" | "dark" | "brand";
  interaction: "step-form" | "single" | "chat";
  animations: boolean;
  rememberSettings: boolean;
  currentStep: number;
};

type UIContextType = {
  ui: UIControllerState;
  updateUI: (patch: Partial<UIControllerState>) => void;

  totalSteps: number;
  goNext: () => void;
  goBack: () => void;
  resetSteps: () => void;
};

/* ================================
   Config
================================ */

const STORAGE_KEY = "ui-controller";
const TOTAL_STEPS = 6;

const defaultUI: UIControllerState = {
  layoutMode: "simple",
  theme: "light",
  interaction: "step-form",
  animations: true,
  rememberSettings: true,
  currentStep: 1,
};

const UIContext = createContext<UIContextType | null>(null);

/* ================================
   Helpers
================================ */

function getStepFromPath(pathname: string) {
  const match = pathname.match(/\/builder\/step(\d+)/);
  if (!match) return null;
  const step = Number(match[1]);
  return Number.isFinite(step) ? step : null;
}

/* ================================
   Provider
================================ */

export function UIProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const [ui, setUI] = useState<UIControllerState>(defaultUI);

  /* -------------------------------
     Load saved UI once
  -------------------------------- */
  useEffect(() => {
    if (typeof window === "undefined") return;

    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;

    try {
      const parsed = JSON.parse(saved) as UIControllerState;
      setUI((prev) => ({
        ...prev,
        ...parsed,
        currentStep: prev.currentStep, // URL will control step
      }));
    } catch (e) {
      console.error("Invalid saved UI state", e);
    }
  }, []);

  /* -------------------------------
     Sync step from URL
  -------------------------------- */
  useEffect(() => {
    const step = getStepFromPath(pathname);
    if (!step) return;

    setUI((prev) =>
      prev.currentStep === step ? prev : { ...prev, currentStep: step }
    );
  }, [pathname]);

  /* -------------------------------
     Persist UI
  -------------------------------- */
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (ui.rememberSettings) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ui));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [ui]);

  /* -------------------------------
     State helpers
  -------------------------------- */
  const updateUI = (patch: Partial<UIControllerState>) => {
    setUI((prev) => ({ ...prev, ...patch }));
  };

  /* -------------------------------
     Navigation (URL is truth)
  -------------------------------- */
  const goNext = () => {
    const current = getStepFromPath(pathname) ?? ui.currentStep;
    const next = Math.min(current + 1, TOTAL_STEPS);

    setUI((prev) => ({ ...prev, currentStep: next }));
    router.push(`/builder/step${next}`);
  };

  const goBack = () => {
    const current = getStepFromPath(pathname) ?? ui.currentStep;
    const prevStep = Math.max(current - 1, 1);

    setUI((prev) => ({ ...prev, currentStep: prevStep }));
    router.push(`/builder/step${prevStep}`);
  };

  const resetSteps = () => {
    setUI((prev) => ({ ...prev, currentStep: 1 }));
    router.push(`/builder/step1`);
  };

  /* -------------------------------
     Context value
  -------------------------------- */
  const value = useMemo(
    () => ({
      ui,
      updateUI,
      totalSteps: TOTAL_STEPS,
      goNext,
      goBack,
      resetSteps,
    }),
    [ui, pathname]
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

/* ================================
   Hook
================================ */

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used within UIProvider");
  return ctx;
}
