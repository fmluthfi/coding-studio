import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Coding Studio Software House | Jasa Pembuatan Website & Aplikasi Profesional",
  description:
    "Coding Studio Software House - Jasa pembuatan website, landing page, dashboard admin, sistem informasi, dan solusi digital untuk UMKM, instansi pendidikan, pemerintah, hingga startup. Kualitas premium, harga terjangkau.",
  keywords: [
    "software house",
    "jasa pembuatan website",
    "landing page",
    "dashboard admin",
    "sistem informasi",
    "web developer",
    "coding studio",
    "UMKM digital",
  ],
  openGraph: {
    title: "Coding Studio Software House",
    description:
      "Partner Digital Terpercaya untuk Website, Aplikasi, dan Sistem Informasi Profesional",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
