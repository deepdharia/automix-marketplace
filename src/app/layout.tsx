import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AutoMix Marketplace",
  description: "Buy and sell independent music with perfect AutoMix transitions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black text-white min-h-screen">{children}</body>
    </html>
  );
}
