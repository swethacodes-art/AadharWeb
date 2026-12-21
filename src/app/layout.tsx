import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "RailReserve | Railway Ticket Booking System Using Aadhaar",
  description:
    "Academic prototype for a secure, privacy-first railway ticket reservation system with identity assurance and alternative ID support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
          <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p>
              <strong>Academic Prototype Notice:</strong> Proposed Railway Ticket
              Booking System Using Aadhaar. Not an official IRCTC or UIDAI service.
            </p>
            <p className="text-slate-400">
              Phase 1 — Authentication, Salted Credentials &amp; Session Security
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
