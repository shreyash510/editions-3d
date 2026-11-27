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
  title: "Strakly: The Gymnasion",
  description:
    "Gym management software for members, attendance, payments, trainers and your shop. 2,500 years of training, now run on Strakly.",
  metadataBase: new URL("https://strakly.com"),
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
