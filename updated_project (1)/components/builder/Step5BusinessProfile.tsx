"use client";

import { useEffect } from "react";
import { useBusinessProfile } from "@/context/BusinessProfileContext";

const DEFAULT_QUOTE_BEHAVIOR = {
  quoteType: "estimate" as "instant" | "estimate" | "request",
  requiredCustomerFields: {
    name: true,
    phone: true,
    email: false,
    address: false,
  },
  extraQuestions: [] as string[],
};

export default function Step5BusinessProfile() {
  const { profile, updateProfile } = useBusinessProfile();

  // ✅ fallback if profile.quoteBehavior is missing
  const qb = profile.quoteBehavior ?? DEFAULT_QUOTE_BEHAVIOR;

  // ✅ self-heal: if missing, persist default into profile once
  useEffect(() => {
    if (!profile.quoteBehavior) {
      updateProfile({ quoteBehavior: DEFAULT_QUOTE_BEHAVIOR });
    }
    // only run when quoteBehavior becomes missing/present
  }, [profile.quoteBehavior, updateProfile]);

  function updateQuoteBehavior(update: Partial<typeof qb>) {
    updateProfile({
      quoteBehavior: {
        ...qb,
        ...update,
      },
    });
  }

  function toggleField(field: keyof typeof qb.requiredCustomerFields) {
    updateQuoteBehavior({
      requiredCustomerFields: {
        ...qb.requiredCustomerFields,
        [field]: !qb.requiredCustomerFields[field],
      },
    });
  }

  function addExtraQuestion() {
    updateQuoteBehavior({
      extraQuestions: [...qb.extraQuestions, ""],
    });
  }

  function updateExtraQuestion(index: number, value: string) {
    const updated = [...qb.extraQuestions];
    updated[index] = value;
    updateQuoteBehavior({ extraQuestions: updated });
  }

  function removeExtraQuestion(index: number) {
    const updated = [...qb.extraQuestions];
    updated.splice(index, 1);
    updateQuoteBehavior({ extraQuestions: updated });
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Step 5 — Quote Behavior</h2>

      <div className="space-y-2">
        <label className="font-medium block">Quote Type</label>
        <select
          className="border rounded px-3 py-2 w-full"
          value={qb.quoteType}
          onChange={(e) =>
            updateQuoteBehavior({ quoteType: e.target.value as any })
          }
        >
          <option value="instant">Instant Quote</option>
          <option value="estimate">Estimate</option>
          <option value="request">Request Only</option>
        </select>
      </div>

      <div className="space-y-2">
        <h3 className="font-medium">Required Customer Fields</h3>

        <div className="space-y-2">
          {Object.entries(qb.requiredCustomerFields).map(([field, value]) => (
            <label key={field} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={value}
                onChange={() =>
                  toggleField(field as keyof typeof qb.requiredCustomerFields)
                }
              />
              <span className="capitalize">{field}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="font-medium">Extra Questions</h3>

        {qb.extraQuestions.length === 0 && (
          <p className="text-gray-500">No extra questions yet.</p>
        )}

        {qb.extraQuestions.map((q, i) => (
          <div key={i} className="flex gap-2">
            <input
              className="border rounded px-3 py-2 w-full"
              value={q}
              onChange={(e) => updateExtraQuestion(i, e.target.value)}
              placeholder="Ask the customer something..."
            />
            <button className="text-red-600" onClick={() => removeExtraQuestion(i)}>
              ✕
            </button>
          </div>
        ))}

        <button className="border px-4 py-2 rounded" onClick={addExtraQuestion}>
          + Add Question
        </button>
      </div>
    </div>
  );
}
