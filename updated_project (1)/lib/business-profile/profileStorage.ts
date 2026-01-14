// lib/business-profile/profileStorage.ts

// Function to load profile from localStorage
export function loadProfile() {
  try {
    const storedProfile = localStorage.getItem("businessProfile");
    return storedProfile ? JSON.parse(storedProfile) : null;
  } catch (error) {
    console.error("Error loading profile from localStorage:", error);
    return null;
  }
}

// Function to save profile to localStorage
export function saveProfile(profile: any) {
  try {
    localStorage.setItem("businessProfile", JSON.stringify(profile));
  } catch (error) {
    console.error("Error saving profile to localStorage:", error);
  }
}

// Function to clear profile from localStorage
export function clearProfile() {
  try {
    localStorage.removeItem("businessProfile");
  } catch (error) {
    console.error("Error clearing profile from localStorage:", error);
  }
}

// Function to export the profile (e.g., as a JSON file)
export function exportProfile(profile: any) {
  try {
    const blob = new Blob([JSON.stringify(profile)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "businessProfile.json";
    a.click();
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Error exporting profile:", error);
  }
}
