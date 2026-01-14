// context/UIContext.tsx

import { createContext, useContext, useState, ReactNode, useEffect } from "react";

// UIControllerState defines the shape of the UI state
export type UIControllerState = {
  layoutMode: "simple" | "pro" | "compact" | "luxury";
  theme: "light" | "dark" | "brand";
  interaction: "step-form" | "single" | "chat";
  animations: boolean;
  rememberSettings: boolean;
  currentStep: number; // Adding currentStep to manage step navigation
};

const STORAGE_KEY = "ui-controller";  // Key to store in localStorage

const defaultUI: UIControllerState = {
  layoutMode: "simple",
  theme: "light",
  interaction: "step-form",
  animations: true,
  rememberSettings: true,
  currentStep: 1,  // Default starting step
};

const UIContext = createContext<any | null>(null);

// UIProvider component to manage and provide UI state
export function UIProvider({ children }: { children: ReactNode }) {
  const [ui, setUI] = useState<UIControllerState>(defaultUI);

  // Load UI state from localStorage if it exists
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setUI(JSON.parse(saved));
    }
  }, []);

  // Save UI state to localStorage whenever it changes
  useEffect(() => {
    if (ui.rememberSettings) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ui));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [ui]);

  // Function to update the UI state
  const updateUI = (patch: Partial<UIControllerState>) => setUI((prev) => ({ ...prev, ...patch }));

  // Function to go to the next step (for step navigation)
  const goNext = () => updateUI({ currentStep: ui.currentStep + 1 });

  return (
    <UIContext.Provider value={{ ui, updateUI, goNext }}>
      {children}
    </UIContext.Provider>
  );
}

// Custom hook to access the UI context
export function useUI() {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error("useUI must be used within UIProvider");
  }
  return context;
}
