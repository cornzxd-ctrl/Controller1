"use client";
import { createContext, useContext, useState, ReactNode } from "react";

export type BusinessProfileType = {
  name?: string;
  industry?: string;
  serviceArea?: string;
  contactEmail?: string;
  description?: string;
};

export type ServiceType = {
  id: string;
  name: string;
  description: string;
  pricingStyle: string;
};

type BuilderState = {
  businessProfile: BusinessProfileType | null;
  services: ServiceType[];
  quoteSettings: Record<string, any>;
};

type BuilderContextType = {
  data: BuilderState;
  setData: React.Dispatch<React.SetStateAction<BuilderState>>;
  updateSection: (key: keyof BuilderState, value: any) => void;

  // 🔥 NEW CONTROLLER SYSTEM
  controllerEnabled: boolean;
  enableController: () => void;
  disableController: () => void;
};

const BuilderContext = createContext<BuilderContextType | null>(null);

export function BuilderProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<BuilderState>({
    businessProfile: null,
    services: [],
    quoteSettings: {},
  });

  const updateSection = (key: keyof BuilderState, value: any) => {
    setData(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  // 🔥 CONTROLLER STATE
  const [controllerEnabled, setControllerEnabled] = useState(false);

  const enableController = () => setControllerEnabled(true);
  const disableController = () => setControllerEnabled(false);

  return (
    <BuilderContext.Provider
      value={{
        data,
        setData,
        updateSection,

        // expose controller power
        controllerEnabled,
        enableController,
        disableController,
      }}
    >
      {children}
    </BuilderContext.Provider>
  );
}

export function useBuilder() {
  const ctx = useContext(BuilderContext);
  if (!ctx) throw new Error("useBuilder must be used inside BuilderProvider");
  return ctx;
}
