"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Step4State = {
  tone: "friendly" | "professional" | "simple";
  detailLevel: "short" | "standard" | "deep";
  mobilePriority: boolean;
};

type Page4Store = {
  step4: Step4State;
  updateStep4: (data: Partial<Step4State>) => void;
};

const Page4Context = createContext<Page4Store | null>(null);

export function Page4Provider({ children }: { children: ReactNode }) {
  const [step4, setStep4] = useState<Step4State>({
    tone: "friendly",
    detailLevel: "standard",
    mobilePriority: true,
  });

  function updateStep4(data: Partial<Step4State>) {
    setStep4(prev => ({ ...prev, ...data }));
  }

  return (
    <Page4Context.Provider value={{ step4, updateStep4 }}>
      {children}
    </Page4Context.Provider>
  );
}

export function usePage4() {
  const ctx = useContext(Page4Context);
  if (!ctx) throw new Error("usePage4 must be used inside Page4Provider");
  return ctx;
}
