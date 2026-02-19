import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BuildBridge — Homeowner Contractor Marketplace",
  description: "Find and schedule meetings with trusted contractors.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen`}
      >
        <header
          className="sticky top-0 z-50 flex items-center justify-between px-6 h-14"
          style={{ background: "var(--ink)" }}
        >
          <Link
            href="/"
            className="font-serif text-xl text-white tracking-tight"
          >
            Build<span style={{ color: "var(--clay)" }}>Bridge</span>
          </Link>
          <nav className="flex gap-3 items-center">
            <Link
              href="/contractors"
              className="text-xs text-white/60 hover:text-white transition-colors"
            >
              Find Contractors
            </Link>
            <Link
              href="/contractor/register"
              className="text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full"
              style={{ background: "var(--clay)", color: "white" }}
            >
              I'm a Contractor
            </Link>
          </nav>
        </header>

        {children}

        {/*
          Calendly widget script loaded once globally.
          Components call window.Calendly.initInlineWidget() inside useEffect —
          NOT via data-url divs, which don't work with Next.js App Router.
        */}
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
