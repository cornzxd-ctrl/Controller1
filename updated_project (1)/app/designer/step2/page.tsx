"use client";

import { useEffect, useState } from "react";
import { useUI } from "@/context/UIContext";
import { useBuilder } from "@/context/BuilderContext";
import { useController } from "@/context/ControllerContext";

export default function Step2Services() {
  const { goNext, goBack } = useUI();
  const { data, updateSection } = useBuilder();
  const { enable, disable } = useController();

  const [services, setServices] = useState<any[]>(data.services || []);

  // ✅ Controller ON for Step 2 ONLY
  useEffect(() => {
    enable();
    return () => disable();
  }, [enable, disable]);

  function addService() {
    setServices((prev) => [...prev, { name: "", price: "" }]);
  }

  function updateService(i: number, key: string, value: string) {
    setServices((prev) => {
      const copy = [...prev];
      copy[i] = { ...copy[i], [key]: value };
      return copy;
    });
  }

  function handleContinue() {
    updateSection("services", services);
    goNext();
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Step 2 — Services</h2>

      {services.map((s, i) => (
        <div key={i} className="border p-3 rounded space-y-2">
          <input
            className="border p-2 w-full rounded"
            placeholder="Service Name"
            value={s.name}
            onChange={(e) => updateService(i, "name", e.target.value)}
          />

          <input
            className="border p-2 w-full rounded"
            placeholder="Price"
            value={s.price}
            onChange={(e) => updateService(i, "price", e.target.value)}
          />
        </div>
      ))}

      <button onClick={addService} className="border px-4 py-2 rounded">
        + Add Service
      </button>

      <div className="flex justify-between pt-4">
        <button onClick={goBack} className="border px-4 py-2 rounded">
          Back
        </button>

        <button onClick={handleContinue} className="px-4 py-2 bg-black text-white rounded">
          Continue
        </button>
      </div>
    </div>
  );
}
