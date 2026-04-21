import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Sony WH-1000XM6 | Silence, Perfected",
  description: "Experience the next generation of noise cancelling. The Sony WH-1000XM6 combines cinematic sound with industry-leading technology.",
  keywords: ["Sony", "WH-1000XM6", "Headphones", "Noise Cancelling", "Audiophile", "Wireless Headphones"],
  authors: [{ name: "Sony Creative Lab" }],
  openGraph: {
    title: "Sony WH-1000XM6 | Silence, Perfected",
    description: "Industry-leading noise cancelling, re-engineered.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} selection:bg-brand-blue selection:text-white`}>
      <body className="bg-brand-black text-white antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
