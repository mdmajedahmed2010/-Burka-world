"use client";

/**
 * BURKA WORLD — Brand Story Component
 * Finlay Square, Chittagong | Exclusive Dubai Abayas & Modest Luxury
 */

import Link from "next/link";
import Image from "next/image";

export function BrandStory() {
  return (
    <section className="bg-[#f7f4ed] border-t border-[#d4af37]/30 py-16 md:py-24">
      <div className="container mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Photo */}
          <div className="lg:col-span-6 relative aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5] rounded-sm overflow-hidden shadow-sm group reveal">
            <Image
              src="/images/burkaworld/showroom.jpg"
              alt="BURKA WORLD Showroom — Finlay Square, Chittagong"
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Gold accent overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.08),transparent_50%)]" />
            {/* Heritage badge */}
            <div className="absolute bottom-5 left-5 bg-[#0c0c0e]/90 backdrop-blur-sm border border-[#d4af37]/40 px-4 py-2.5 rounded-sm">
              <p className="text-[#d4af37] text-[9px] uppercase tracking-[0.25em] font-bold">BURKA WORLD</p>
              <p className="text-white text-xs font-semibold mt-0.5">Shop 120, Finlay Square, Ctg</p>
            </div>
          </div>

          {/* Right Side: Brand Narrative */}
          <div className="lg:col-span-6 space-y-6 lg:pl-8 reveal [transition-delay:200ms]">
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#d4af37] font-bold">
              আমাদের গল্প • Our Story
            </p>

            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight text-[#0c0c0e] font-heading">
              Authentic Dubai Abayas,
              <br />
              <span className="italic font-normal text-[#d4af37]">Crafted for Modest Elegance</span>
            </h2>

            <div className="border-l-2 border-[#d4af37]/50 pl-4 py-1 text-neutral-700 italic text-sm">
              &ldquo;BURKA WORLD brings 100% original Dubai Cherry abayas, shimmer silk collections, and hand-embellished zari party wear to women across Bangladesh.&rdquo;
            </div>

            <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
              <p>
                BURKA WORLD (বোরকা ওয়ার্ল্ড) চট্টগ্রামের ফিনলে স্কয়ার শপিং মলের একটি স্বনামধন্য ও নির্ভরযোগ্য ইসলামিক মডেস্ট ফ্যাশন ব্র্যান্ড। প্রিমিয়াম দুবাই চেরি ফেব্রিক্স ও নিখুঁত কারচুপির কাজে তৈরি আমাদের প্রতিটি আবায়া।
              </p>
              <p>
                দৈনন্দিন ব্যবহার কিংবা বিয়ের জাকজমকপূর্ণ অনুষ্ঠান — আমাদের কালেকশনের সাইজ ৫২ থেকে ৫৮ ইঞ্চি পর্যন্ত পাওয়া যায়। ঘরে বসেই ক্যাশ অন ডেলিভারি (COD) সুবিধায় আনবক্সিং চেক করে অর্ডার নিন।
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-[#d4af37]/20">
              <div className="text-center">
                <p className="text-2xl font-bold text-[#0c0c0e]">10K+</p>
                <p className="text-[10px] uppercase tracking-wide text-neutral-500 font-medium">Happy Clients</p>
              </div>
              <div className="text-center border-x border-[#d4af37]/20">
                <p className="text-2xl font-bold text-[#0c0c0e]">100%</p>
                <p className="text-[10px] uppercase tracking-wide text-neutral-500 font-medium">Dubai Fabric</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-[#0c0c0e]">3-Day</p>
                <p className="text-[10px] uppercase tracking-wide text-neutral-500 font-medium">Easy Exchange</p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center justify-center h-12 px-8 bg-[#0c0c0e] text-[#d4af37] text-xs font-bold uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all duration-300 rounded-sm shadow-luxury hover:shadow-gold-glow border border-[#d4af37]/40 active:scale-[0.98]"
              >
                আমাদের সম্পর্কে জানুন →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

