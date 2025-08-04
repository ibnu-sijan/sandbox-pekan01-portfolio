import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { headers } from "next/headers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio of Ibnu",
  description: "Tugas Pekan 01 Sandbox HSI",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const headerList = headers();
  const pathname = (await headerList).get("x-current-path");

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased lg:flex lg:flex-col justify-center`}>
        {children}
        <Footer year={new Date().getFullYear() } />
      </body>
    </html>
  );
}
