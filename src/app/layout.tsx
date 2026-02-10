import type { Metadata } from "next";
import { Playfair_Display, Cinzel, Lato } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import MobileNav from "@/components/layout/MobileNav";
import WhatsAppFab from "@/components/ui/WhatsAppFab";
import PageLoader from "@/components/ui/PageLoader";
import OffersTicker from "@/components/marketing/OffersTicker";
import FloatingEvents from "@/components/forms/FloatingEvents";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Araku Cafe | Premium Dining in Tirupati",
  description: "Experience the elegance of Araku Valley flavors in the heart of Tirupati. Authentic biryanis, gourmet coffee, and luxury ambiance.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "The Araku Cafe",
  },
};

export const viewport = {
  themeColor: "#1a4d2e",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${cinzel.variable} ${lato.variable} font-sans antialiased bg-forest-green text-cream`}
      >
        {children}
        <Footer />
        <MobileNav />
        <WhatsAppFab />
        <FloatingEvents />
      </body>
    </html>
  );
}
