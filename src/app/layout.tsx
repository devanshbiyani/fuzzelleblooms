import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Fuzzelle Blooms - Handcrafted Floral Decorations in Delhi",
  description: "Expert handcrafted floral services for gifts and place decorations in Delhi, India. Personalized bouquets and event floral arrangements.",
  keywords: ["florists Delhi", "handcrafted flowers", "floral gifts", "wedding florals", "event decorations"],
  alternates: {
    canonical: "/",
    languages: {
      "en": "/",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
