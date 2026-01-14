"use client";

import { useEffect } from "react";
import { usePage4 } from "@/context/Page4Context";
import { useBuilder } from "@/context/BuilderContext";

export default function Step4BusinessProfile() {
  const { step4, updateStep4 } = usePage4();
  const { updateSection } = useBuilder();

  // Sync Step4 → BuilderContext
  useEffect(() => {
    updateSection("experience", step4);
  }, [step4]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Step 4 — Quote Experience</h2>

      <p className="text-gray-600 max-w-3xl">
        Control how your quotes feel to customers.
      </p>

      {/* Tone */}
      <div>
        <label className="block mb-1 font-medium">Tone</label>
        <select
          className="border rounded px-3 py-2 w-full"
          value={step4.tone}
          onChange={e => updateStep4({ tone: e.target.value as any })}
        >
          <option value="friendly">Friendly</option>
          <option value="professional">Professional</option>
          <option value="simple">Simple</option>
        </select>
      </div>

      {/* Detail */}
      <div>
        <label className="block mb-1 font-medium">Detail Level</label>
        <select
          className="border rounded px-3 py-2 w-full"
          value={step4.detailLevel}
          onChange={e => updateStep4({ detailLevel: e.target.value as any })}
        >
          <option value="short">Short Summary</option>
          <option value="standard">Balanced Detail</option>
          <option value="deep">Highly Detailed</option>
        </select>
      </div>

      {/* Mobile Priority */}
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={step4.mobilePriority}
          onChange={e => updateStep4({ mobilePriority: e.target.checked })}
        />
        <span>Prioritize mobile readability</span>
      </div>
    </div>
  );
}
