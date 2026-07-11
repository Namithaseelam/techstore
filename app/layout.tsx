import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import BootstrapClient from "@/components/layout/BootstrapClient";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://techstore-black.vercel.app"),

  title: {
    default: "TechStore",
    template: "%s | TechStore",
  },

  description: "Premium electronics store built with Next.js and TypeScript.",

  keywords: ["Next.js", "TypeScript", "Electronics", "Bootstrap", "TechStore"],

  authors: [
    {
      name: "Namitha Seelam",
    },
  ],

  creator: "Namitha Seelam",

  openGraph: {
    title: "TechStore",

    description: "Premium Electronics Store",

    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="d-flex flex-column min-vh-100">
        <BootstrapClient />

        <AuthProvider>
          <CartProvider>
            <Navbar />

            <main className="flex-grow-1">{children}</main>

            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
