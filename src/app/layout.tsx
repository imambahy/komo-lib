import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

import { Merriweather } from "next/font/google";
const merriweather = Merriweather({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Komorebi",
  description: "Sunlight filtering through trees - A quiet reading space",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${merriweather.variable} bg-white font-sans text-gray-900 antialiased dark:bg-zinc-950 dark:text-gray-100`}
      >
        <Navbar />
        {children}
        <Footer />  
      </body>
    </html>
  );
}
