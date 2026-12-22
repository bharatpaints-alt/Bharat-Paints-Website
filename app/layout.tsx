import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "@/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://bharat.giopaints.com'),
  icons: { icon: "/BHARAT_PAINTS_LOGO_jpg.jpeg" },
  title: "Bharat Paints — Paint Expert | Karnal",
  description:
    "Bharat Paints, Karnal, since 1976. Explore interior and exterior paints, waterproofing, wood coatings, industrial coatings and painting services.",
  keywords: [
    "paints karnal",
    "interior painting",
    "exterior painting",
    "waterproofing",
    "paint dealer",
  ],
  openGraph: {
    title: "Bharat Paints — Paint Expert | Karnal",
    description: "Trusted paint expert since 1976",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ "--font-fraunces": "Georgia, serif", "--font-inter": "system-ui" } as React.CSSProperties}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
