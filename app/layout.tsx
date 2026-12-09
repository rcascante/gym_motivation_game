import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "./globals.css";
import { en } from "@/lib/i18n/en";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: en.meta.title,
  description: en.meta.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Brainstorm & Chill",
    title: "Brainstorm & Chill",
    description: en.meta.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: en.meta.ogAlt }],
  },
  twitter: { card: "summary_large_image", title: "Brainstorm & Chill", description: en.meta.description, images: ["/og.png"] },
  icons: { icon: "/icon.svg" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F1F2ED",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
