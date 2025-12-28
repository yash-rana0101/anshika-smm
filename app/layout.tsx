import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anshika Negi - Social Media Manager & Content Creator | Instagram @clipswithanshii",
  description: "Anshika Negi is a Social Media Manager & Content Creator specializing in viral Instagram reels and creative content. Follow @clipswithanshii for engaging stories that drive real engagement.",
  keywords: "Anshika Negi, social media manager, content creator, Instagram reels, clipswithanshii, viral content, digital marketing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
