"use client";

import { useBusinessProfile } from "@/context/BusinessProfileContext";
import { useUI } from "@/context/UIContext";
import { useState } from "react";

export default function ServicesPage() {
  const { profile, updateProfile } = useBusinessProfile();
  const { goNext, goBack } = useUI();

  const [newService, setNewService] = useState({
    name: "",
    description: "",
    pricingStyle: "estimate",
  });

  function addService() {
    if (!newService.name.trim()) return;

    updateProfile({
      services: [
        ...profile.services,
        {
          id: crypto.randomUUID(),
          name: newService.name,
          description: newService.description,
          pricingStyle: newService.pricingStyle as any,
        },
      ],
    });

    setNewService({ name: "", description: "", pricingStyle: "estimate" });
  }

  function removeService(id: string) {
    updateProfile({
      services: profile.services.filter((s) => s.id !== id),
    });
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Step 2 — Services You Offer</h1>
      <p className="text-gray-600">
        Add the services your business provides. These become selectable when
        creating quotes.
      </p>

      {/* EXISTING SERVICES LIST */}
      {profile.services.length === 0 ? (
        <p className="text-gray-500">No services added yet.</p>
      ) : (
        <div className="space-y-4">
          {profile.services.map((service) => (
            <div
              key={service.id}
              className="border p-4 rounded flex justify-between items-center"
            >
              <div>
                <h3 className="font-semibold">{service.name}</h3>
                <p className="text-sm text-gray-600">
                  {service.description || "No description"}
                </p>
                <p className="text-xs mt-1">
                  Pricing Style: <b>{service.pricingStyle}</b>
                </p>
              </div>

              <button
                className="text-red-600"
                onClick={() => removeService(service.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      {/* ADD SERVICE FORM */}
      <div className="border p-4 rounded space-y-4 bg-white">
        <h2 className="font-medium">Add a Service</h2>

        <input
          className="border w-full p-2 rounded"
          placeholder="Service Name"
          value={newService.name}
          onChange={(e) =>
            setNewService({ ...newService, name: e.target.value })
          }
        />

        <textarea
          className="border w-full p-2 rounded"
          placeholder="Short description"
          value={newService.description}
          onChange={(e) =>
            setNewService({ ...newService, description: e.target.value })
          }
        />

        <select
          className="border w-full p-2 rounded"
          value={newService.pricingStyle}
          onChange={(e) =>
            setNewService({ ...newService, pricingStyle: e.target.value })
          }
        >
          <option value="fixed">Fixed Price</option>
          <option value="range">Price Range</option>
          <option value="custom">Custom Per Quote</option>
          <option value="contact">Contact For Pricing</option>
        </select>

        <button
          onClick={addService}
          className="bg-black text-white px-4 py-2 rounded w-full"
        >
          Add Service
        </button>
      </div>

      {/* STEP CONTROLS */}
      <div className="flex justify-between">
        <button className="px-4 py-2 border rounded" onClick={goBack}>
          Back
        </button>

        <button
          className="px-4 py-2 bg-black text-white rounded"
          onClick={goNext}
          disabled={profile.services.length === 0}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
