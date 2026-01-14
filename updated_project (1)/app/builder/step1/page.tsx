"use client";  // Indicating this is a client-side component

import { useState, useEffect } from "react";
import Head from "next/head";  // Import next/head for per-page metadata
import { useUIController } from "@/context/UIContext";  // Use the UIController context
import { useBuilder } from "@/context/BuilderContext";
import { useController } from "@/context/ControllerContext";

export default function Step1BusinessProfile() {
  const { ui, setCurrentStep } = useUIController();  // Access currentStep and setCurrentStep from the context
  const { goNext } = useUIController();  // Navigate to the next step (using goNext)
  const { data, updateSection } = useBuilder();  // Manage the builder state
  const { enable } = useController();  // Enable controller for this page

  const businessProfile = data.businessProfile;

  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("");
  const [serviceArea, setServiceArea] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [description, setDescription] = useState("");

  // ✅ Turn controller ON for this page
  useEffect(() => {
    console.log("Enabling controller...");
    enable();
  }, [enable]);

  // Load existing values from the business profile
  useEffect(() => {
    console.log("Business Profile Data: ", businessProfile);  // Debug log
    if (!businessProfile) return;

    setName(businessProfile.name || "");
    setIndustry(businessProfile.industry || "");
    setServiceArea(businessProfile.serviceArea || "");
    setContactEmail(businessProfile.contactEmail || "");
    setDescription(businessProfile.description || "");
  }, [businessProfile]);

  // Handle Continue (go to the next step)
  function handleContinue() {
    console.log("Handling continue...");  // Debug log
    updateSection("businessProfile", {
      name,
      industry,
      serviceArea,
      contactEmail,
      description,
    });

    // Increment the current step after handling the form submission
    setCurrentStep(ui.currentStep + 1);  // Go to the next step
    goNext();  // Navigate to the next step
  }

  return (
    <>
      {/* Page-Specific Metadata */}
      <Head>
        <title>Business Profile - Quote Builder</title>
        <meta name="description" content="Enter your business profile details to proceed." />
      </Head>

      {/* Page Content */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Business Profile</h2>

        {/* Input Fields */}
        <div className="space-y-2">
          <div>
            <label htmlFor="name" className="block text-sm font-medium">Business Name</label>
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
            <label htmlFor="industry" className="block text-sm font-medium">Industry</label>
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
            <label htmlFor="serviceArea" className="block text-sm font-medium">Service Area</label>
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
            <label htmlFor="contactEmail" className="block text-sm font-medium">Contact Email</label>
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
            <label htmlFor="description" className="block text-sm font-medium">Description</label>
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

        {/* Continue Button */}
        <div className="mt-6">
          <button
            onClick={handleContinue}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg w-full"
          >
            Continue
          </button>
        </div>
      </div>
    </>
  );
}
