// lib/business-profile/businessProfile.ts

// Type definition for BusinessProfile
export type BusinessProfile = {
  name: string;
  address: string;
  phone: string;
  email: string;
  // You can add other fields relevant to your business profile here
};

// Default profile data
export const defaultBusinessProfile: BusinessProfile = {
  name: "Default Business",
  address: "123 Default St, Business City",
  phone: "(555) 123-4567",
  email: "contact@defaultbusiness.com",
};
