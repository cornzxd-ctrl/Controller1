"use client";

import { Page4Provider } from "@/context/Page4Context";
import Step4BusinessProfile from "@/components/builder/Step4BusinessProfile";
import { useUI } from "@/context/UIContext";

export default function Step4Page() {
  const { goNext, goBack } = useUI();

  return (
    <Page4Provider>
      <div className="space-y-8">
        <Step4BusinessProfile />

        {/* Navigation */}
        <div className="flex justify-between pt-6">
          <button className="px-4 py-2 border rounded" onClick={goBack}>
            Back
          </button>

          <button className="px-4 py-2 bg-black text-white rounded" onClick={goNext}>
            Continue
          </button>
        </div>
      </div>
    </Page4Provider>
  );
}
