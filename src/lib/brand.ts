/**
 * Single source of truth for brand identity strings + colors.
 * Keep marketing copy and product naming consistent by importing from here.
 */
export const brand = {
  name: "LaunchLift",
  product: "First Customer OS",
  fullName: "LaunchLift First Customer OS",
  tagline: "From Launch Day to First Paying Customer",
  promise:
    "We don't sell marketing tools. Our team discovers, contacts, and converts your first customers for you — you just track the progress.",
  colors: {
    primary: "#0F172A", // Deep Navy
    secondary: "#10B981", // Emerald Green
    accent: "#38BDF8", // Sky Blue
  },
} as const;
