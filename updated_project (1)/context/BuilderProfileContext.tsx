"use client";

import { createContext, useContext, useState, ReactNode } from "react";

// Define a more structured Profile type
type Profile = {
  name: string;
  email: string;
  // Add other fields relevant to your profile
};

type BuilderProfileStore = {
  profile: Profile | null;
  updateProfile: (data: Profile) => void;
};

const BuilderProfileContext = createContext<BuilderProfileStore | null>(null);

export function BuilderProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null);

  function updateProfile(data: Profile) {
    setProfile(data);
  }

  return (
    <BuilderProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </BuilderProfileContext.Provider>
  );
}

export function useBuilderProfile() {
  const ctx = useContext(BuilderProfileContext);
  if (!ctx) throw new Error("useBuilderProfile must be used inside provider");
  return ctx;
}
