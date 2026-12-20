import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
