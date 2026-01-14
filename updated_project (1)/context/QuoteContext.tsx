"use client";

import { createContext, useContext, ReactNode, useState } from "react";

export type QuoteOption = {
  id: string;
  label: string;
  description?: string;
  price: number;
};

export type QuoteData = {
  companyName: string;
  industry?: string;
  employees?: number;
  selectedOptionIds: string[];
};

const defaultQuote: QuoteData = {
  companyName: "",
  industry: "",
  employees: undefined,
  selectedOptionIds: [],
};

const AVAILABLE_OPTIONS: QuoteOption[] = [
  { id: "branding", label: "Branding Pack", price: 1200 },
  { id: "analytics", label: "Analytics Integration", price: 800 },
  { id: "support", label: "Priority Support (12mo)", price: 600 },
  { id: "custom_dev", label: "Custom Development", price: 2500 },
];

type QuoteStore = {
  data: QuoteData;
  updateQuote: (patch: Partial<QuoteData>) => void;
  toggleOption: (id: string) => void;
  resetQuote: () => void;
  AVAILABLE_OPTIONS: QuoteOption[];
  total: number;
};

const QuoteContext = createContext<QuoteStore | null>(null);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(defaultQuote);

  const updateQuote = (patch: Partial<QuoteData>) =>
    setData((prev) => ({ ...prev, ...patch }));

  const toggleOption = (id: string) =>
    setData((prev) =>
      prev.selectedOptionIds.includes(id)
        ? {
            ...prev,
            selectedOptionIds: prev.selectedOptionIds.filter((x) => x !== id),
          }
        : { ...prev, selectedOptionIds: [...prev.selectedOptionIds, id] }
    );

  const resetQuote = () => setData(defaultQuote);

  const total =
    500 +
    data.selectedOptionIds
      .map((id) => AVAILABLE_OPTIONS.find((o) => o.id === id)?.price ?? 0)
      .reduce((a, b) => a + b, 0);

  return (
    <QuoteContext.Provider
      value={{
        data,
        updateQuote,
        toggleOption,
        resetQuote,
        AVAILABLE_OPTIONS,
        total,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used in QuoteProvider");
  return ctx;
}
