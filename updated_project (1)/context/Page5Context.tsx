"use client";

import { createContext, useContext, useState, ReactNode } from "react";

const defaultState = {
  quoteType: "instant",
  requiredCustomerFields: {
    name: true,
    email: true,
    phone: false,
    address: false,
  },
  extraQuestions: [] as string[],
};

const Page5Context = createContext<any>(null);

export function Page5Provider({ children }: { children: ReactNode }) {
  const [step5, setStep5] = useState(defaultState);

  const updateStep5 = (data: Partial<typeof defaultState>) => {
    setStep5(prev => ({ ...prev, ...data }));
  };

  const addExtraQuestion = () =>
    setStep5(prev => ({
      ...prev,
      extraQuestions: [...prev.extraQuestions, ""],
    }));

  const updateExtraQuestion = (index: number, value: string) => {
    setStep5(prev => {
      const updated = [...prev.extraQuestions];
      updated[index] = value;
      return { ...prev, extraQuestions: updated };
    });
  };

  const removeExtraQuestion = (index: number) => {
    setStep5(prev => {
      const updated = [...prev.extraQuestions];
      updated.splice(index, 1);
      return { ...prev, extraQuestions: updated };
    });
  };

  return (
    <Page5Context.Provider
      value={{
        step5,
        updateStep5,
        addExtraQuestion,
        updateExtraQuestion,
        removeExtraQuestion,
      }}
    >
      {children}
    </Page5Context.Provider>
  );
}

export const usePage5 = () => useContext(Page5Context);
