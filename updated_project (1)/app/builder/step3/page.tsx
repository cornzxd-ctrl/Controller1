"use client";

import { useState, useEffect } from "react";
import { useBuilder } from "@/context/BuilderContext";
import { useController } from "@/context/ControllerContext";

export default function Step3BusinessProfile() {
  const { data, updateSection } = useBuilder();
  const {  enable, disable } = useController();
 


  // 🔒 Make sure controller is OFF on this page
  useEffect(() => {
    disable();
  }, []);

  const step3 = data.quoteSettings || {};

  const [localData, setLocalData] = useState({
    taxRate: step3.taxRate || "",
    discountType: step3.discountType || "none",
    notes: step3.notes || "",
  });

  // Sync changes into global builder state
  useEffect(() => {
    updateSection("quoteSettings", localData);
  }, [localData]);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Quote Settings</h2>

      <div>
        <label className="block mb-1">Tax Rate (%)</label>
        <input
          type="number"
          value={localData.taxRate}
          onChange={(e) =>
            setLocalData({ ...localData, taxRate: e.target.value })
          }
          className="border p-2 rounded w-full"
        />
      </div>

      <div>
        <label className="block mb-1">Discount Type</label>
        <select
          value={localData.discountType}
          onChange={(e) =>
            setLocalData({ ...localData, discountType: e.target.value })
          }
          className="border p-2 rounded w-full"
        >
          <option value="none">None</option>
          <option value="flat">Flat Discount</option>
          <option value="percent">Percent Discount</option>
        </select>
      </div>

      <div>
        <label className="block mb-1">Extra Notes</label>
        <textarea
          value={localData.notes}
          onChange={(e) =>
            setLocalData({ ...localData, notes: e.target.value })
          }
          className="border p-2 rounded w-full"
        />
      </div>
    </div>
  );
}
