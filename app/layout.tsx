import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Daniel Nava • Engineer",
  description: "Portfolio of Daniel Nava, a Software Engineer.",
  icons: {
    icon: "/icon.png",
  },
  openGraph: {
    title: "Daniel Nava • Engineer",
    description: "Portfolio of Daniel Nava, a Software Engineer",
    url: "https://daniel-nava-portfolio.vercel.app",
    siteName: "Daniel Nava Portfolio",
    images: [
      {
        url: "/icon.png",
        width: 1200,
        height: 630,
        alt: "Daniel Nava Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Daniel Nava • Engineer",
    description: "Portfolio of Daniel Nava, a Software Engineer",
    images: ["/icon.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <Analytics />
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
