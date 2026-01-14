"use client";

import { usePage6 } from "@/context/Page6Context";

export default function Step6BusinessProfile() {
  const { step6, updateStep6 } = usePage6();

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Final Review & Lock</h2>

      <div>
        <label className="font-semibold block">Final Review Notes</label>
        <textarea
          value={step6.finalReviewNotes}
          onChange={(e) =>
            updateStep6({ finalReviewNotes: e.target.value })
          }
          className="border rounded p-2 w-full"
          placeholder="Notes about final configuration"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={step6.approvalRequired}
          onChange={(e) =>
            updateStep6({ approvalRequired: e.target.checked })
          }
        />
        <span>Require admin approval before quotes can be sent</span>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={step6.locked}
          onChange={(e) => updateStep6({ locked: e.target.checked })}
        />
        <span>Lock configuration after completion</span>
      </div>
    </div>
  );
}
