import type { Metadata, Viewport } from "next";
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Hanzi - Learn Chinese Vocabulary & Pronunciation",
  description: "Import vocabulary from JSON lists, practice pronunciation with real-time voice feedback, and learn Chinese offline. 100% private and on-device.",
  keywords: ["learn chinese", "hanzi", "chinese pronunciation", "chinese vocabulary", "json vocabulary", "offline learning"],
  authors: [{ name: "Hanzi Team" }],
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-brand-red/20 selection:text-brand-red">
        {children}
      </body>
    </html>
  );
}
