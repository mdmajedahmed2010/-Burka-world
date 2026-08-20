"use client";

/**
 * BURKA WORLD — Short Brand Story Section (Homepage)
 * Finlay Square, Chittagong, Bangladesh | Exclusive Dubai Abayas & Modest Luxury
 */

import Link from "next/link";
import Image from "next/image";
import { Sparkles, ArrowRight, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export function EditorialSection() {
  return (
    <section className="py-16 md:py-24 bg-[#fdfbf7] relative border-y border-[#d4af37]/30 overflow-hidden">
      <div className="absolute top-0 bottom-0 left-1/3 w-[1px] bg-[#d4af37]/20 hidden lg:block" />
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px 0px" }}
        className="container mx-auto px-4 md:px-12 lg:px-16 max-w-7xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left: Image (Showroom) */}
          <motion.div
            variants={{
              hidden: { opacity: 0, x: -30 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
              },
            }}
            className="lg:col-span-5 relative group"
          >
            <div className="absolute -inset-2 bg-[#0c0c0e]/5 border border-[#d4af37]/40 rounded-sm -z-10 translate-x-3 translate-y-3 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:translate-y-1.5" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-neutral-100 shadow-md">
              <Image
                src="/images/burkaworld/showroom.jpg"
                alt="BURKA WORLD Showroom — Finlay Square, Chittagong"
                fill
                className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute bottom-3 left-3 right-3 bg-black/80 backdrop-blur-md p-2.5 rounded border border-[#d4af37]/40 flex items-center gap-2 text-white">
                <MapPin className="h-4 w-4 text-[#d4af37] shrink-0" />
                <p className="text-[11px] font-medium leading-tight">
                  Shop #120, 1st Floor, Finlay Square, Chittagong
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            variants={{
              hidden: { opacity: 0, x: 30 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] },
              },
            }}
            className="lg:col-span-7 space-y-5 lg:pl-4"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#d4af37] animate-pulse" />
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#d4af37] font-extrabold">
                  ABOUT BURKA WORLD (বোরকা ওয়ার্ল্ড)
                </p>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-[1.15] text-[#0c0c0e] font-heading">
                The Epitome of <span className="italic font-normal text-[#d4af37]">Modest Luxury & Elegance</span>
              </h2>
            </div>

            <p className="text-sm md:text-base text-neutral-600 leading-relaxed">
              BURKA WORLD (বোরকা ওয়ার্ল্ড) চট্টগ্রামের অন্যতম সেরা ও বিশ্বস্ত প্রিমিয়াম আবায়া ও বোরকা শোরুম। আমরা সরাসরি দুবাই থেকে আমদানিকৃত ১০০% আসল চেরি ফেব্রিক্স, শিমার সিল্ক ও রাজকীয় জড়ি কারচুপির ইউনিক ডিজাইনার কালেকশন অফার করি।
            </p>

            <div className="p-4 md:p-5 bg-white border-l-4 border-[#d4af37] rounded-sm shadow-sm border border-neutral-100">
              <p className="text-xs md:text-sm text-[#0c0c0e] leading-relaxed font-medium italic">
                &ldquo;আমাদের প্রতিটি আবায়া মার্জিত শালীনতা, আরামদায়ক কাপড় এবং প্রিমিয়াম কারিগরির অপূর্ব মেলবন্ধন। সরাসরি শোরুমে এসে অথবা ঘরে বসে ক্যাশ অন ডেলিভারিতে শপিং করুন নিশ্চিন্তে।&rdquo;
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/collections"
                className="inline-flex items-center justify-center h-12 px-8 bg-[#0c0c0e] hover:bg-black text-[#d4af37] text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 rounded-sm shadow-luxury hover:shadow-gold-glow border border-[#d4af37]/40 active:scale-[0.98]"
              >
                Explore Collections
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0c0c0e] border-b-2 border-[#d4af37] hover:border-[#0c0c0e] pb-1 transition-all"
              >
                Read Full Story & Showroom Info
                <ArrowRight className="h-3.5 w-3.5 text-[#d4af37]" />
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

