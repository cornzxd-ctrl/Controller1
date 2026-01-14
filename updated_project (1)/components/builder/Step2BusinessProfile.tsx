"use client";

import { useState, useEffect } from "react";
import { useUI } from "@/context/UIContext";
import { useBuilder } from "@/context/BuilderContext";

export default function Step2BusinessProfile() {
  const { goNext, goBack } = useUI();
  const { data, updateSection } = useBuilder();

  const businessProfile = data.businessProfile;

  const [services, setServices] = useState([]);

  // Load saved services if they exist
  useEffect(() => {
    if (data.services?.length) {
      setServices(data.services);
    }
  }, [data.services]);

  // Stop user if Step 1 isn't done
  if (!businessProfile) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-xl font-bold">Something went wrong</h2>
        <p className="text-gray-600 mt-2">
          Business profile not found. Please complete Step 1.
        </p>

        <button className="mt-6 px-4 py-2 border rounded" onClick={goBack}>
          Go Back
        </button>
      </div>
    );
  }

  function addService() {
    setServices(prev => [
      ...prev,
      {
        id: Date.now(),
        name: "",
        description: "",
        pricingStyle: "fixed",
      },
    ]);
  }

  function removeService(id) {
    setServices(prev => prev.filter(s => s.id !== id));
  }

  function updateService(id, key, value) {
    setServices(prev =>
      prev.map(s => (s.id === id ? { ...s, [key]: value } : s))
    );
  }

  function handleContinue() {
    updateSection("services", services);
    goNext();
  }

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">
        Step 2 — What Do You Sell?
      </h2>

      <p className="text-gray-600 max-w-3xl">
        Add the services your business offers. These become selectable quote
        options for your customers.
      </p>

      <div className="space-y-6">
        {services.length === 0 && (
          <div className="text-gray-500">
            No services added yet. Click “Add Service”.
          </div>
        )}

        {services.map(service => (
          <div key={service.id} className="border rounded p-4 bg-white space-y-4">
            <div className="flex justify-between">
              <h3 className="font-semibold">Service</h3>

              <button
                className="text-red-600 text-sm"
                onClick={() => removeService(service.id)}
              >
                Remove
              </button>
            </div>

            <input
              className="w-full border rounded px-3 py-2"
              placeholder="Service name"
              value={service.name}
              onChange={e => updateService(service.id, "name", e.target.value)}
            />

            <textarea
              className="w-full border rounded px-3 py-2 h-24"
              placeholder="Describe this service clearly"
              value={service.description}
              onChange={e => updateService(service.id, "description", e.target.value)}
            />

            <div>
              <label className="block mb-1 font-medium">Pricing Style</label>

              <select
                className="border rounded px-3 py-2 w-full"
                value={service.pricingStyle}
                onChange={e =>
                  updateService(service.id, "pricingStyle", e.target.value)
                }
              >
                <option value="fixed">Fixed — One exact price</option>
                <option value="range">Range — "$100–$300 depending on job"</option>
                <option value="custom">Custom — Pricing depends on details</option>
                <option value="contact">
                  No pricing — customer must contact you
                </option>
              </select>
            </div>
          </div>
        ))}
      </div>

      <button className="border px-4 py-2 rounded" onClick={addService}>
        + Add Service
      </button>

      <div className="flex justify-between pt-6">
        <button className="px-4 py-2 border rounded" onClick={goBack}>
          Back
        </button>

        <button
          className="px-4 py-2 bg-black text-white rounded"
          onClick={handleContinue}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
