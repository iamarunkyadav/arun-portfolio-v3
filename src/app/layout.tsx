import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arun Kumar Yadav - Product, Visual & Lab",
  description:
    "Three-room portfolio of Arun Kumar Yadav (M.Des NID Gandhinagar): product systems, tour visuals and brand identity, and WebGL/hardware prototypes.",
  openGraph: {
    title: "Arun Kumar Yadav - Portfolio",
    description:
      "Product systems, visual direction, and studio lab experiments backed by a live Google Sheets CMS.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmPlexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
