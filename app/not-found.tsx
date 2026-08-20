/**
 * BURKA WORLD — 404 Not Found Page
 * Finlay Square, Chittagong | Exclusive Dubai Abayas & Modest Luxury
 */

import Link from "next/link";
import Image from "next/image";
import { BUSINESS } from "@/lib/constants";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16 bg-[#fdfbf7]">
      <div className="text-center space-y-8 max-w-lg">
        {/* Brand Logo */}
        <div className="flex justify-center">
          <div className="relative w-24 h-24 rounded-full overflow-hidden ring-4 ring-[#d4af37]/40 shadow-lg bg-[#0c0c0e]">
            <Image
              src="/images/burkaworld/logo.jpg"
              alt="BURKA WORLD"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* 404 Text */}
        <div className="space-y-3">
          <p className="text-8xl md:text-9xl font-black text-[#0c0c0e]/10 leading-none">404</p>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0c0c0e]">
            পেজটি পাওয়া যাচ্ছে না
          </h1>
          <p className="text-sm text-neutral-600 leading-relaxed max-w-sm mx-auto">
            দুঃখিত, আপনি যে পেজটি খুঁজছেন সেটি সরানো হয়েছে বা লিংকটি সঠিক নয়। আমাদের হোম পেজে ফিরে যান।
          </p>
        </div>

        {/* Brand Tagline */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0c0c0e]/5 border border-[#d4af37]/30">
          <span className="text-[#d4af37] text-xs">✦</span>
          <p className="text-[11px] text-[#0c0c0e] font-semibold tracking-wide">
            BURKA WORLD — Exclusive Dubai Cherry Abayas & Shimmer Silk Collections
          </p>
          <span className="text-[#d4af37] text-xs">✦</span>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center h-12 px-8 rounded-sm bg-[#0c0c0e] text-[#d4af37] font-bold text-xs uppercase tracking-[0.18em] hover:bg-black transition-all shadow-luxury active:scale-[0.98]"
          >
            হোম পেজে যান
          </Link>
          <Link
            href="/collections/dubai-cherry-abayas"
            className="inline-flex items-center justify-center h-12 px-6 rounded-sm border-2 border-[#0c0c0e]/30 text-[#0c0c0e] text-xs uppercase tracking-[0.15em] font-bold hover:bg-[#0c0c0e]/5 hover:border-[#0c0c0e] transition-all"
          >
            কালেকশন দেখুন
          </Link>
        </div>

        {/* Quick Links */}
        <div className="pt-2 flex items-center justify-center gap-6 text-xs text-muted-foreground">
          <Link href="/about" className="hover:text-[#0c0c0e] transition-colors font-medium">
            About Us
          </Link>
          <span className="text-[#d4af37]">·</span>
          <Link href="/contact" className="hover:text-[#0c0c0e] transition-colors font-medium">
            Contact Us
          </Link>
          <span className="text-[#d4af37]">·</span>
          <a
            href={BUSINESS.FACEBOOK}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0c0c0e] transition-colors font-medium"
          >
            Facebook Inbox (Amanullah199)
          </a>
        </div>
      </div>
    </div>
  );
}

