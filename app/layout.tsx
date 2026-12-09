import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sai Krishna & Akhila | Wedding Celebration",
  description: "With the blessings of our families, we invite you to celebrate with us.",
  openGraph: {
    title: "Sai Krishna & Akhila",
    description: "A celebration of love, family and forever.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
