// Public, non-secret configuration. Set these in .env.local and in Vercel.
// The owner must fill them in before launch (see README → Launch checklist).

export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ownerName: process.env.NEXT_PUBLIC_OWNER_NAME || "",
  privacyContact: process.env.NEXT_PUBLIC_PRIVACY_CONTACT || "",
};

// Private research artefacts live on Miro boards with restricted access managed
// by Rita. The site only links to them; it never hosts the documents.
const MIRO_BOARD = "https://miro.com/app/board/uXjVEERrkhY=/";
export const researchLinks: Record<"screening" | "guion" | "matrices", string> = {
  screening: process.env.NEXT_PUBLIC_MIRO_SCREENING_URL || MIRO_BOARD,
  guion: process.env.NEXT_PUBLIC_MIRO_GUION_URL || MIRO_BOARD,
  matrices: process.env.NEXT_PUBLIC_MIRO_MATRICES_URL || MIRO_BOARD,
};
