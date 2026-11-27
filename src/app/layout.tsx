import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import MouseParallax from "@/components/MouseParallax";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Dreamscape Edition",
  description: "A scroll-driven 3D experiment built with Next.js and Three.js.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${serif.variable} antialiased`}>
      <body>
        <MouseParallax />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
