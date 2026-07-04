import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500"],
});

const utility = Manrope({
  subsets: ["latin"],
  variable: "--font-utility",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://morow.com"),
  title: {
    default: "MOROW — Designed for Tomorrow",
    template: "%s — MOROW",
  },
  description:
    "MOROW is a loudspeaker manufacturer built on precision engineering and uncompromising craft. Walnut, aluminum, and bronze, shaped for a future worth listening to.",
  keywords: [
    "MOROW",
    "loudspeakers",
    "high-end audio",
    "luxury speakers",
    "hi-fi",
    "audio engineering",
  ],
  openGraph: {
    title: "MOROW — Designed for Tomorrow",
    description:
      "A loudspeaker manufacturer built on precision engineering and uncompromising craft.",
    url: "https://morow.com",
    siteName: "MOROW",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MOROW — Designed for Tomorrow",
    description:
      "A loudspeaker manufacturer built on precision engineering and uncompromising craft.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${utility.variable}`}>
      <body className="bg-bg text-warm-white font-body antialiased">
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
