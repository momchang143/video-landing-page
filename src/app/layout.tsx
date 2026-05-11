import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Premium Video Production | Beta Waitlist",
  description: "Join the waitlist for our premium video production services. We specialize in high-end commercial, documentary, and promo videos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Fallback to Inter while the Metropolis font files are pending */}
      <body className={inter.className}>{children}</body>
    </html>
  );
}
