"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { BusinessProfile, defaultBusinessProfile } from "@/lib/business-profile/businessProfile";
import {
  saveProfile,
  loadProfile,
  clearProfile,
  exportProfile,
} from "@/lib/business-profile/profileStorage";

// Type definition for BusinessProfile context
type BusinessProfileContextType = {
  profile: BusinessProfile;
  setProfile: (profile: BusinessProfile) => void;
  updateProfile: (partial: Partial<BusinessProfile>) => void;
  resetProfile: () => void;
  exportProfile: () => void;
};

// Create the context for Business Profile
const BusinessProfileContext = createContext<BusinessProfileContextType | null>(null);

// BusinessProfileProvider component to manage and provide the business profile state
export function BusinessProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<BusinessProfile>(defaultBusinessProfile);

  // Load the profile from localStorage when the component mounts
  useEffect(() => {
    const existing = loadProfile();
    if (existing) setProfile(existing); // If a saved profile exists, set it
  }, []);

  // Update the profile and save it to localStorage
  function updateProfile(partial: Partial<BusinessProfile>) {
    const updated = { ...profile, ...partial };
    setProfile(updated); // Update the state
    saveProfile(updated); // Persist to localStorage
  }

  // Reset the profile to default and clear localStorage
  function resetProfile() {
    setProfile(defaultBusinessProfile);
    clearProfile(); // Clear saved profile in localStorage
  }

  return (
    <BusinessProfileContext.Provider
      value={{
        profile,
        setProfile,
        updateProfile,
        resetProfile,
        exportProfile: () => exportProfile(profile), // Expose exportProfile functionality
      }}
    >
      {children}
    </BusinessProfileContext.Provider>
  );
}

// Custom hook to access the BusinessProfile context
export function useBusinessProfile() {
  const ctx = useContext(BusinessProfileContext);
  if (!ctx) throw new Error("useBusinessProfile must be used inside provider");
  return ctx;
}
