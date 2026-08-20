/**
 * BURKA WORLD — Checkout Layout
 * Isolated layout for focused checkout flow
 */

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#fdfbf7]">
      {/* Minimal Header */}
      <header className="bg-white border-b border-[#e8e2d5] shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            href="/cart"
            className="flex items-center gap-2 text-sm text-[#0c0c0e]/80 hover:text-[#d4af37] font-semibold transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Cart
          </Link>
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl md:text-2xl font-black tracking-tight text-[#0c0c0e] font-heading">
              BURKA
            </span>
            <span className="text-xl md:text-2xl font-black tracking-tight text-[#dc2626] font-heading">
              WORLD
            </span>
          </Link>
          <div className="w-24" /> {/* Spacer for centering */}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Minimal Footer */}
      <footer className="border-t border-[#e8e2d5] py-6 bg-white">
        <div className="container mx-auto px-4 text-center text-xs text-muted-foreground font-medium">
          <p>
            © {new Date().getFullYear()} BURKA WORLD (বোরকা ওয়ার্ল্ড). All rights reserved.{" "}
            <Link href="/terms" className="underline hover:text-[#0c0c0e]">
              Terms
            </Link>{" "}
            ·{" "}
            <Link href="/refund-policy" className="underline hover:text-[#0c0c0e]">
              Refund Policy
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}

