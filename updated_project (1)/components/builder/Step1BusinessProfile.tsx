"use client";

import { useState, useEffect } from "react";
import { useUI } from "@/context/UIContext";
import { useBuilder } from "@/context/BuilderContext";
import { useController } from "@/context/ControllerContext";

export default function Step1BusinessProfile() {
  const { currentStep, goNext } = useUI();
  const { data, updateSection } = useBuilder();
  const { enable } = useController();

  const businessProfile = data.businessProfile || {};

  const [name, setName] = useState(businessProfile.name || "");
  const [industry, setIndustry] = useState(businessProfile.industry || "");
  const [serviceArea, setServiceArea] = useState(businessProfile.serviceArea || "");
  const [contactEmail, setContactEmail] = useState(businessProfile.contactEmail || "");
  const [description, setDescription] = useState(businessProfile.description || "");

  useEffect(() => {
    enable();
  }, [enable]);

  function handleContinue() {
    updateSection("businessProfile", {
      name,
      industry,
      serviceArea,
      contactEmail,
      description,
    });

    goNext(); // only advance once
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Business Profile</h2>

      <div className="space-y-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium">
            Business Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full p-2 border rounded"
            placeholder="Enter business name"
          />
        </div>

        <div>
          <label htmlFor="industry" className="block text-sm font-medium">
            Industry
          </label>
          <input
            id="industry"
            type="text"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="mt-1 block w-full p-2 border rounded"
            placeholder="Enter industry"
          />
        </div>

        <div>
          <label htmlFor="serviceArea" className="block text-sm font-medium">
            Service Area
          </label>
          <input
            id="serviceArea"
            type="text"
            value={serviceArea}
            onChange={(e) => setServiceArea(e.target.value)}
            className="mt-1 block w-full p-2 border rounded"
            placeholder="Enter service area"
          />
        </div>

        <div>
          <label htmlFor="contactEmail" className="block text-sm font-medium">
            Contact Email
          </label>
          <input
            id="contactEmail"
            type="email"
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            className="mt-1 block w-full p-2 border rounded"
            placeholder="Enter contact email"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium">
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 block w-full p-2 border rounded"
            rows={4}
            placeholder="Enter business description"
          />
        </div>
      </div>

      <div className="mt-6">
        <button
          onClick={handleContinue}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg w-full"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
