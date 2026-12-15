import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://sai-akhila-wedding-5kee.vercel.app"
  ),

  title: "Sai Krishna & Akhila | Wedding Invitation",

  description:
    "With the blessings of our elders, we cordially invite you to celebrate our wedding on 12 February 2027.",

  openGraph: {
    title: "Sai Krishna & Akhila | Wedding Invitation",

    description:
      "Join us as we begin our journey together. 12 February 2027 | Meghana Convention, Keesara.",

    url: "https://sai-akhila-wedding-5kee.vercel.app/",

    siteName: "Sai Krishna & Akhila",

    images: [
  {
    url: "/wedding-preview.jpg",
    secureUrl: "https://sai-akhila-wedding-5kee.vercel.app/wedding-preview.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Sai Krishna & Akhila Wedding Invitation - 12 February 2027",
  },
],

    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Sai Krishna & Akhila | Wedding Invitation",
    description: "Join us in celebrating our wedding on 12 February 2027.",
    images: ["/wedding-preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
