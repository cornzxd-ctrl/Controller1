// app/MetadataWrapper.tsx (Server Component)
import { Metadata } from "next";

// Global metadata for the app using Metadata API
export const metadata: Metadata = {
  title: "Quote Builder",
  description: "Build professional quotes with ease and accuracy",
  // Example: You can add more meta tags like Open Graph, Twitter Cards, etc.
  openGraph: {
    title: "Quote Builder",
    description: "Build professional quotes with ease and accuracy",
    url: "https://yourwebsite.com",
    images: [
      {
        url: "https://yourwebsite.com/og-image.jpg",
        width: 800,
        height: 600,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Quote Builder",
    description: "Build professional quotes with ease and accuracy",
    image: "https://yourwebsite.com/twitter-image.jpg",
  },
};
