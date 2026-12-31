import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "ReStore Nepal", template: "%s | ReStore Nepal" },
  description: "Buy and sell used electronics across Nepal.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`} data-scroll-behavior="smooth">
      <body className="min-h-dvh bg-page font-sans text-gray-900">{children}</body>
    </html>
  );
}
