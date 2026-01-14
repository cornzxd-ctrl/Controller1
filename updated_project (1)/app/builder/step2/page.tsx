"use client";

import { useUI } from "@/context/UIContext";
import { useBuilder } from "@/context/BuilderContext";
import { useState, useEffect } from "react";

// ✅ THIS is the real global controller
import { useController } from "@/context/ControllerContext";

export default function Step2Services() {
  const { goNext, goBack } = useUI();
  const { data, updateSection } = useBuilder();
  

  // ✅ Correct controller (GLOBAL KILLSWITCH)
  const { enable, disable } = useController();

  const [services, setServices] = useState(data.services || []);

  // 🔥 Enable controller when here — turns on GLOBAL overlay
  useEffect(() => {
    disable();
    return () => enable();
  }, []);

  function addService() {
    setServices(prev => [...prev, { name: "", price: "" }]);
  }

  function updateService(i: number, key: string, value: string) {
    const updated = [...services];
    updated[i][key] = value;
    setServices(updated);
  }

  function handleContinue() {
    updateSection("services", services);
    goNext();
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Services</h2>

      {services.map((s: any, i: number) => (
        <div key={i} className="border p-3 mb-2 rounded">
          <input
            className="border p-2 w-full mb-2"
            placeholder="Service Name"
            value={s.name}
            onChange={e => updateService(i, "name", e.target.value)}
          />

          <input
            className="border p-2 w-full"
            placeholder="Price"
            value={s.price}
            onChange={e => updateService(i, "price", e.target.value)}
          />
        </div>
      ))}

      <button onClick={addService} className="border px-4 py-2">
        + Add Service
      </button>

      <div className="flex justify-between mt-6">
        <button onClick={goBack} className="border px-4 py-2">
          Back
        </button>

        <button onClick={handleContinue} className="border px-4 py-2">
          Continue
        </button>
      </div>
    </div>
  );
}
