import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ChemRevise — Edexcel AS Chemistry",
  description: "Past papers, mark schemes, and topic guides for Edexcel AS Chemistry Paper 1 (2016–2024)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
      style={{ colorScheme: "light", backgroundColor: "#f8fafc" }}
    >
      <body className="min-h-full flex flex-col antialiased" style={{ backgroundColor: "#f8fafc", color: "#0f172a" }}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-200 py-4 text-center text-xs text-slate-400">
          Edexcel AS Chemistry · Paper 1 · 8CH0/01 · 2016–2024
        </footer>
      </body>
    </html>
  );
}
