"use client";

/**
 * BURKA WORLD — Hero Section Component
 * Finlay Square, Chittagong | Exclusive Dubai Abayas & Modest Luxury
 */

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "/images/burkaworld/showroom.jpg",
    title: "EXCLUSIVE DUBAI CHERRY ABAYAS",
    subtitle: "১০০% অরিজিনাল দুবাই চেরি ফেব্রিক্স ও এক্সক্লুসিভ কালেকশন — ফিনলে স্কয়ার শোরুম, চট্টগ্রাম।",
    link: "/collections/dubai-cherry-abayas",
    overline: "✦ New Arrival Collection 2026 ✦",
  },
  {
    image: "/images/burkaworld/metallic-lilac-shimmer.jpg",
    title: "ROYAL SHIMMER SILK PARTY ABAYAS",
    subtitle: "গ্লসি টেক্সচার্ড পার্টি আবায়া — এক্সক্লুসিভ মেটালিক লিলাক, ডাস্টি পিচ ও আইস ব্লু শেডস।",
    link: "/collections/shimmer-silk-abayas",
    overline: "✦ Luxury Shimmer Silk Edit ✦",
  },
  {
    image: "/images/burkaworld/royal-blue-zari.jpg",
    title: "ZARI & STONE HEAVY EMBELLISHED ABAYAS",
    subtitle: "বিয়ে ও উৎসবের জন্য এক্সক্লুসিভ গোল্ডেন জড়ি ও নিখুঁত স্টোন কারচুপির গর্জিয়াস বোরকা।",
    link: "/collections/zari-stone-party-wear",
    overline: "✦ Wedding & Bridal Couture ✦",
  },
];

export function HeroSection() {
  const [current, setCurrent] = useState(0);

  // Automatic slide rotation every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden bg-neutral-900 group">
      {/* Active and Inactive Slides Container */}
      {slides.map((slide, index) => {
        const isActive = index === current;
        return (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <div
              className={`absolute inset-0 transition-transform duration-[6500ms] ease-out ${
                isActive ? "scale-105" : "scale-100"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent md:from-black/75" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_left_center,rgba(0,0,0,0.5),transparent_60%)]" />
            </div>

            {/* Overlaid Editorial Content */}
            <div className="relative z-20 h-full flex items-center">
              <div className="container mx-auto px-6 md:px-8">
                <div
                  className={`max-w-lg transition-all duration-700 delay-300 transform ${
                    isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                >
                  <p className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-[#d4af37] font-bold mb-3">
                    {slide.overline}
                  </p>

                  <h1 className="text-[34px] sm:text-[44px] md:text-[52px] lg:text-[60px] font-bold text-white leading-[1.1] tracking-tight mb-4 font-heading">
                    {slide.title}
                  </h1>

                  <p className="text-xs sm:text-sm md:text-base text-neutral-200 max-w-sm leading-relaxed mb-6 md:mb-8 font-medium">
                    {slide.subtitle}
                  </p>

                  <Link
                    href={slide.link}
                    className="inline-flex items-center justify-center h-11 md:h-12 px-6 md:px-8 bg-[#d4af37] hover:bg-[#c39e2d] text-[#0c0c0e] text-xs font-bold uppercase tracking-[0.15em] transition-all rounded-sm shadow-md active:scale-[0.98]"
                  >
                    কালেকশন দেখুন →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Manual Sliding Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center size-10 md:size-12 rounded-full border border-white/10 bg-black/30 text-white hover:bg-[#d4af37] hover:text-black transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center size-10 md:size-12 rounded-full border border-white/10 bg-black/30 text-white hover:bg-[#d4af37] hover:text-black transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
      </button>

      {/* Bottom Progress/Dot indicators */}
      <div className="absolute bottom-6 left-0 right-0 z-30 flex justify-center gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === current ? "w-6 bg-[#d4af37]" : "w-1.5 bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === current ? "true" : "false"}
          />
        ))}
      </div>
    </section>
  );
}

