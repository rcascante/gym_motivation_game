// Public, non-secret configuration. Set these in .env.local and in Vercel.
// The owner must fill them in before launch (see README → Launch checklist).

export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ownerName: process.env.NEXT_PUBLIC_OWNER_NAME || "",
  privacyContact: process.env.NEXT_PUBLIC_PRIVACY_CONTACT || "",
};
