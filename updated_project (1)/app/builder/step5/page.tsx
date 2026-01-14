"use client";

import Step5BusinessProfile from "@/components/builder/Step5BusinessProfile";
import { useUI } from "@/context/UIContext";

export default function Step5Page() {
  const { goNext, goBack } = useUI();

  return (
    <div className="space-y-8">
      <Step5BusinessProfile />

      <div className="flex justify-between pt-6">
        <button className="px-4 py-2 border rounded" onClick={goBack}>
          Back
        </button>

        <button className="px-4 py-2 bg-black text-white rounded" onClick={goNext}>
          Continue
        </button>
      </div>
    </div>
  );
}
