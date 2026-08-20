import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us — BURKA WORLD (বোরকা ওয়ার্ল্ড) | Finlay Square, Chittagong",
  description:
    "BURKA WORLD — Exclusive Dubai Cherry abayas, shimmer silk party wear, and modest luxury fashion. Visit our showroom at Finlay Square Shopping Mall, 1st Floor, Shop #120, Chittagong.",
  openGraph: {
    title: "About Us — BURKA WORLD Finlay Square",
    description:
      "The premier destination for luxury Dubai abayas and modest elegance in Chittagong, Bangladesh.",
    images: ["/images/burkaworld/showroom.jpg"],
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#fdfbf7]">
      {/* Hero Section */}
      <section className="relative h-[45vh] md:h-[55vh] overflow-hidden bg-[#0c0c0e]">
        <Image
          src="/images/burkaworld/showroom.jpg"
          alt="BURKA WORLD Showroom — Finlay Square, Chittagong"
          fill
          className="object-cover opacity-50"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0e]/80 via-[#0c0c0e]/60 to-[#0c0c0e]/95" />
        <div className="absolute inset-0 flex items-center justify-center flex-col text-center px-6">
          <span className="inline-block px-4 py-1.5 border border-[#d4af37]/50 bg-[#d4af37]/10 text-[#d4af37] text-[10px] uppercase tracking-[0.28em] font-bold rounded-full mb-4">
            আমাদের পরিচিতি • ABOUT US
          </span>
          <div className="flex items-center gap-2 mb-3">
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight font-heading">
              BURKA
            </h1>
            <h1 className="text-4xl md:text-6xl font-black text-[#dc2626] tracking-tight leading-tight font-heading">
              WORLD
            </h1>
          </div>
          <p className="text-[#d4af37] text-base md:text-lg font-semibold tracking-widest uppercase">
            বোরকা ওয়ার্ল্ড • Finlay Square, Chittagong
          </p>
        </div>
      </section>

      {/* Tagline Banner */}
      <section className="bg-[#0c0c0e] py-6 px-6 text-center border-t border-[#d4af37]/30">
        <p className="text-[#d4af37] text-sm md:text-base font-semibold tracking-wide max-w-3xl mx-auto">
          ✦ &quot;100% Authentic Dubai Cherry Fabric, Shimmer Silk & Designer Party Abayas in Bangladesh&quot; ✦
        </p>
      </section>

      {/* Brand Story */}
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden shadow-lg border border-[#d4af37]/30">
              <Image
                src="/images/burkaworld/showroom.jpg"
                alt="BURKA WORLD Showroom at Finlay Square"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#0c0c0e]/90 backdrop-blur-sm border border-[#d4af37]/40 px-4 py-2.5 rounded-sm">
                <p className="text-[#d4af37] text-[9px] uppercase tracking-widest font-bold">
                  Exclusive Showroom
                </p>
                <p className="text-white text-xs font-medium mt-0.5">{BUSINESS.ADDRESS}</p>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#d4af37] font-bold mb-3">
                  আমাদের গল্প ও দর্শন
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-[#0c0c0e] leading-tight mb-4 font-heading">
                  Chattogram&apos;s Premier Destination for
                  <br />
                  <span className="italic font-normal text-[#d4af37]">Modest Luxury Abayas & Hijab Sets</span>
                </h2>
              </div>

              <div className="border-l-4 border-[#d4af37] pl-5 py-2 bg-white rounded-r-sm shadow-sm border border-neutral-100">
                <p className="text-[#0c0c0e] italic text-sm leading-relaxed font-medium">
                  BURKA WORLD (বোরকা ওয়ার্ল্ড) — শালীনতা এবং আধুনিক ট্রেন্ডের এক অপূর্ব সমন্বয়। আমরা প্রতিটি নারীর শালীন সাজসজ্জাকে আরও মার্জিত ও আত্মবিশ্বাসী করে তুলতে প্রতিশ্রুতিবদ্ধ।
                </p>
              </div>

              <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
                <p>
                  আমাদের সংগ্রহে রয়েছে সরাসরি দুবাই থেকে আমদানিকৃত ১০০% আসল চেরি ফেব্রিক্সের আবায়া, লাক্সারি শিমার সিল্ক পার্টি সেট, আধুনিক ফ্রন্ট-জিপ জ্যামিতিক আবায়া এবং ২-পিস কটি আবায়া কালেকশন।
                </p>
                <p>
                  দৈনন্দিন সাধারণ ব্যবহার থেকে শুরু করে বিবাহ, সংবর্ধনা কিংবা যেকোনো ইসলামিক অনুষ্ঠানে আপনার আভিজাত্য ফুটিয়ে তুলতে BURKA WORLD কালেকশন অতুলনীয়।
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 py-5 border-t border-b border-[#d4af37]/30">
                <div className="text-center">
                  <p className="text-2xl font-bold text-[#0c0c0e]">100%</p>
                  <p className="text-[10px] uppercase tracking-wide text-neutral-500 font-bold mt-1">
                    Dubai Fabric
                  </p>
                </div>
                <div className="text-center border-x border-[#d4af37]/30">
                  <p className="text-2xl font-bold text-[#0c0c0e]">3-Day</p>
                  <p className="text-[10px] uppercase tracking-wide text-neutral-500 font-bold mt-1">
                    Easy Exchange
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-[#0c0c0e]">Finlay Sq.</p>
                  <p className="text-[10px] uppercase tracking-wide text-neutral-500 font-bold mt-1">
                    Shop #120 (1st Fl)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Collections */}
      <section className="py-16 bg-[#f7f4ed] px-6 border-t border-[#d4af37]/20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#d4af37] font-bold mb-3">
              আমাদের মূল কালেকশন
            </p>
            <h2 className="text-3xl font-bold text-[#0c0c0e] font-heading">Our Signature Collections</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                name: "Dubai Cherry Abayas",
                desc: "100% Original Dubai Cherry fabric with exquisite shoulder and sleeve floral embroidery.",
                img: "/images/burkaworld/slate-blue-floral.jpg",
                href: "/collections/dubai-cherry-abayas",
              },
              {
                name: "Shimmer Silk Luxury",
                desc: "Royal metallic shimmer silk abayas with delicate handwork pearl and stone embellishments.",
                img: "/images/burkaworld/metallic-lilac-shimmer.jpg",
                href: "/collections/shimmer-silk-luxury",
              },
              {
                name: "Koti & Kimono Abayas",
                desc: "Modern 2-piece layered koti abayas featuring cherry blossom floral embroidered branches.",
                img: "/images/burkaworld/cherry-blossom-koti.jpg",
                href: "/collections/koti-kimono-abayas",
              },
              {
                name: "Zari & Karchupi Party Wear",
                desc: "Royal blue and champagne gold zari handwork abayas designed for grand weddings and celebrations.",
                img: "/images/burkaworld/royal-blue-zari.jpg",
                href: "/collections/zari-karchupi-party-wear",
              },
              {
                name: "Front-Zip Geometric Abayas",
                desc: "Greek geometric motif and champagne gold stone panel abayas with convenient front zippers.",
                img: "/images/burkaworld/gold-stone-zip.jpg",
                href: "/collections/geometric-zip-abayas",
              },
              {
                name: "Kids & Girls Modest Kurtis",
                desc: "Soft cotton and linen kurti dresses with delicate lace borders for young modest girls.",
                img: "/images/burkaworld/kids-kurti.jpg",
                href: "/collections/kids-girls-modest-kurtis",
              },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group relative rounded-sm overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300 border border-[#d4af37]/30 hover:border-[#d4af37]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0e]/70 to-transparent" />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-[#0c0c0e] text-sm mb-1">{item.name}</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Support */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#0c0c0e] mb-4 font-heading">শোরুমে স্বাগতম ও যোগাযোগ</h2>
          <p className="text-neutral-600 mb-10 max-w-xl mx-auto text-sm">
            চট্টগ্রাম ফিনলে স্কয়ার শোরুমে সরাসরি এসে ট্রায়াল দিয়ে নিন অথবা ঘরে বসেই ক্যাশ অন ডেলিভারিতে অর্ডার করুন।
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#f7f4ed] rounded-sm p-6 border border-[#d4af37]/30">
              <div className="w-10 h-10 rounded-full bg-[#0c0c0e]/10 flex items-center justify-center mx-auto mb-3">
                <svg className="h-5 w-5 text-[#0c0c0e]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-[#0c0c0e] text-sm mb-2">শোরুমের ঠিকানা</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                {BUSINESS.ADDRESS}
              </p>
            </div>

            <div className="bg-[#f7f4ed] rounded-sm p-6 border border-[#d4af37]/30">
              <div className="w-10 h-10 rounded-full bg-[#0c0c0e]/10 flex items-center justify-center mx-auto mb-3">
                <svg className="h-5 w-5 text-[#0c0c0e]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="font-bold text-[#0c0c0e] text-sm mb-2">ফোন / হোয়াটসঅ্যাপ</h3>
              <a
                href={`tel:${BUSINESS.PHONE}`}
                className="text-xs text-[#0c0c0e] font-bold hover:underline"
              >
                {BUSINESS.PHONE}
              </a>
            </div>

            <div className="bg-[#f7f4ed] rounded-sm p-6 border border-[#d4af37]/30">
              <div className="w-10 h-10 rounded-full bg-[#1877F2]/10 flex items-center justify-center mx-auto mb-3">
                <svg className="h-5 w-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </div>
              <h3 className="font-bold text-[#0c0c0e] text-sm mb-2">Facebook Page</h3>
              <a
                href={BUSINESS.FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#1877F2] font-bold hover:underline"
              >
                Inbox on Facebook
              </a>
            </div>
          </div>

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-12 px-10 bg-[#0c0c0e] text-[#d4af37] text-xs font-bold uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all duration-300 rounded-sm shadow-luxury hover:shadow-gold-glow border border-[#d4af37]/40 active:scale-[0.98]"
            >
              Contact Us Page →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

