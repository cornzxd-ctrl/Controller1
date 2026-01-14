// app/builder/page.tsx
"use client";

import Step1BusinessProfile from "@/components/builder/Step1BusinessProfile";
import Step2BusinessProfile from "@/components/builder/Step2BusinessProfile";
import { useUI } from "@/context/UIContext";

export default function BuilderPage() {
  const { currentStep } = useUI();

  return (
    <div className="space-y-6">
      {currentStep === 1 && <Step1BusinessProfile />}
      {currentStep === 2 && <Step2BusinessProfile />}
    </div>
  );
}
