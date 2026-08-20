"use client";

/**
 * BURKA WORLD — Trust Badges
 * Finlay Square, Chittagong, Bangladesh | Exclusive Dubai Abayas & Modest Luxury
 */

import { useEffect, useRef, useState } from "react";
import { Truck, ShieldCheck, CreditCard, Store, Award, Ruler } from "lucide-react";

const badges = [
  {
    icon: Award,
    title: "১০০% দুবাই ফেব্রিক",
    description: "Original Dubai Cherry & Silk",
  },
  {
    icon: CreditCard,
    title: "Cash on Delivery",
    description: "সারাদেশে দেখে নেওয়ার সুযোগ",
  },
  {
    icon: Store,
    title: "ফিনলে স্কয়ার শোরুম",
    description: "Shop #120, 1st Floor, Ctg",
  },
  {
    icon: ShieldCheck,
    title: "সহজ এক্সচেঞ্জ",
    description: "3 Days Size Guarantee",
  },
  {
    icon: Ruler,
    title: "পারফেক্ট সাইজ",
    description: "Length 52, 54, 56, 58",
  },
  {
    icon: Truck,
    title: "Express Delivery",
    description: "Ctg ৳80 | Outside ৳150",
  },
];

export function TrustBadges() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#fdfbf7] border-y border-[#0c0c0e]/10 py-14 md:py-18 relative">
      {/* Gold divider line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent" />

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 md:gap-6">
          {badges.map((badge, i) => (
            <div
              key={badge.title}
              className={`group flex flex-col items-center text-center gap-3 p-5 md:p-6 rounded-sm bg-white border border-[#e8e2d5] shadow-sm transition-all duration-500 hover:shadow-md hover:border-[#d4af37]/60 hover:-translate-y-1 ${
                isVisible
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-6 scale-[0.98]"
              }`}
              style={{
                transitionDelay: isVisible ? `${i * 80}ms` : "0ms",
              }}
            >
              <div className="flex items-center justify-center size-12 md:size-13 rounded-full bg-[#f7f5ee] text-[#0c0c0e] transition-all duration-500 group-hover:bg-[#0c0c0e] group-hover:text-[#d4af37] shadow-sm">
                <badge.icon className="h-5.5 w-5.5 stroke-[1.4]" />
              </div>

              <div className="space-y-1">
                <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.15em] text-[#0c0c0e] font-sans">
                  {badge.title}
                </p>
                <p className="text-[10px] md:text-[11px] text-neutral-600 leading-relaxed font-sans font-medium">
                  {badge.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

