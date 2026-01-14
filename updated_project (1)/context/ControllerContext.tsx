"use client";

import { createContext, useContext, useState } from "react";

type ControllerContextType = {
  controllerEnabled: boolean;
  enable: () => void;
  disable: () => void;
  toggle: () => void;
};

const ControllerContext = createContext<ControllerContextType | null>(null);

export function ControllerProvider({ children }: { children: React.ReactNode }) {
  // ⬇️ DEFAULT OFF
  const [controllerEnabled, setEnabled] = useState<boolean>(false);

  const enable = () => setEnabled(true);
  const disable = () => setEnabled(false);
  const toggle = () => setEnabled(prev => !prev);

  return (
    <ControllerContext.Provider
      value={{
        controllerEnabled,
        enable,
        disable,
        toggle,
      }}
    >
      {children}
    </ControllerContext.Provider>
  );
}

export function useController() {
  const ctx = useContext(ControllerContext);

  if (!ctx) {
    console.warn("⚠️ useController called outside ControllerProvider");
    return {
      controllerEnabled: false, // ⬅️ also default OFF here
      enable: () => {},
      disable: () => {},
      toggle: () => {},
    };
  }

  return ctx;
}
