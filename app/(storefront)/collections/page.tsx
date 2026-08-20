/**
 * BURKA WORLD — All Collections Page
 * Route: /collections
 */

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { prisma } from "@/lib/db";
import { CATEGORIES } from "@/lib/demo-data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "All Collections — BURKA WORLD | Finlay Square, Chittagong",
  description:
    "Explore exclusive BURKA WORLD abaya collections — Dubai Cherry Abayas, Shimmer Silk Party Abayas, Koti & Kimono Abayas, Zari & Stone Party Wear, and Kids Modest Kurtis.",
};

export default async function CollectionsPage() {
  const curatedCollections = [
    {
      title: "Dubai Cherry Abayas",
      image: "/images/burkaworld/slate-blue-floral.jpg",
      href: "/collections/dubai-cherry-abayas",
      tag: "ORIGINAL DUBAI CHERRY",
      desc: "১০০% অরিজিনাল দুবাই চেরি ফেব্রিক্সের প্রিমিয়াম কালেকশন। ফ্রন্ট জিপ, ফ্লোরাল এমব্রয়ডারি ও রেগুলার ওয়্যার।",
    },
    {
      title: "Shimmer Silk Abayas",
      image: "/images/burkaworld/metallic-lilac-shimmer.jpg",
      href: "/collections/shimmer-silk-abayas",
      tag: "PARTY SHIMMER EDIT",
      desc: "গ্লসি টেক্সচার্ড শিমার সিল্ক পার্টি আবায়া — মেটালিক লিলাক, ডাস্টি পিচ ও আইস ব্লু শেডস।",
    },
    {
      title: "Koti & Kimono Abayas",
      image: "/images/burkaworld/cherry-blossom-koti.jpg",
      href: "/collections/koti-kimono-abayas",
      tag: "LAYERED LUXURY",
      desc: "টু-পিস কোটি ও স্টাইলিশ কিমোনো আবায়া। কন্ট্রাস্ট এমব্রয়ডারি এবং মডেস্ট ওভারলে ডিজাইন।",
    },
    {
      title: "Zari & Stone Party Wear",
      image: "/images/burkaworld/royal-blue-zari.jpg",
      href: "/collections/zari-stone-party-wear",
      tag: "WEDDING & BRIDAL",
      desc: "বিয়ে ও বিশেষ অনুষ্ঠানের জন্য গোল্ডেন জড়ি ও নিখুঁত স্টোন কারচুপির এক্সক্লুসিভ গর্জিয়াস বোরকা।",
    },
    {
      title: "Front-Zip Geometric",
      image: "/images/burkaworld/peach-geometric.jpg",
      href: "/collections/front-zip-geometric",
      tag: "MODERN MINIMAL",
      desc: "জিংক ও গোল্ডেন জিপার এবং জ্যামিতিক প্যাটার্নের কমফোর্টেবল ক্যাজুয়াল ও অফিস ওয়্যার আবায়া।",
    },
    {
      title: "Kids Modest Collection",
      image: "/images/burkaworld/kids-kurti.jpg",
      href: "/collections/kids-modest-collection",
      tag: "GIRLS LUXURY KURTI",
      desc: "ছোট সোনামণিদের জন্য আরামদায়ক সুতি ও জর্জেট মেটেরিয়ালের আকর্ষণীয় পার্টি কুর্তি ও আবায়া।",
    },
  ];

  // Also fetch DB categories so users can easily browse by category too
  let categories = await prisma.category.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });

  if (categories.length === 0) {
    categories = CATEGORIES.map((cat, i) => ({
      id: `demo-cat-${i}`,
      name: cat.name,
      slug: cat.slug,
      parentId: null,
      image: cat.image,
      sortOrder: i,
      isActive: true,
      seoTitle: null,
      seoDesc: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    }));
  }

  return (
    <div className="min-h-screen bg-[#fdfbf7]">
      <div className="container mx-auto px-4 py-8 md:py-12 max-w-7xl">
        <Breadcrumb items={[{ label: "All Collections" }]} />

        {/* Luxury Header */}
        <div className="mt-10 mb-14 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full border border-[#d4af37]/50 bg-[#0c0c0e] text-[#d4af37] text-[10px] uppercase tracking-[0.28em] font-bold mb-4">
            ✦ BURKA WORLD CURATIONS ✦
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#0c0c0e] font-heading">
            All Collections
          </h1>
          <div className="w-20 h-[2px] bg-[#d4af37] mx-auto mt-5" />
          <p className="text-neutral-600 mt-4 text-sm md:text-base max-w-xl mx-auto font-sans">
            Discover our curated modest abaya collections, shimmer silk party series, and imported Dubai Cherry designs.
          </p>
        </div>

        {/* Curated Collections Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-9 mb-24">
          {curatedCollections.map((col) => (
            <Link
              key={col.title}
              href={col.href}
              className="group relative overflow-hidden rounded-sm shadow-luxury hover:shadow-gold-glow transition-all duration-500 aspect-[4/5] bg-neutral-900 block border border-[#e8e6e1]/40"
            >
              <Image
                src={col.image}
                alt={col.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-110 transition-transform duration-[1200ms]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute inset-3.5 border border-[#d4af37]/25 group-hover:border-[#d4af37]/70 transition-all duration-500 pointer-events-none z-10" />

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-20">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/40 text-[#d4af37] text-[9.5px] uppercase tracking-[0.24em] font-bold mb-2.5">
                  ✦ {col.tag}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold font-heading text-white group-hover:text-[#d4af37] transition-colors">
                  {col.title}
                </h2>
                <p className="text-xs md:text-sm text-neutral-300 mt-2 line-clamp-2 leading-relaxed">
                  {col.desc}
                </p>
                <span className="text-[11px] text-[#d4af37] uppercase tracking-[0.16em] font-bold mt-4 inline-flex items-center gap-1.5 group-hover:translate-x-1.5 transition-transform">
                  Explore Collection →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Category Switcher */}
        <div className="border-t border-black/10 pt-12 pb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-serif text-[#1a1a1a]">Shop by Category</h3>
            <Link
              href="/categories"
              className="text-xs uppercase tracking-widest font-bold text-[#0c0c0e] hover:text-[#d4af37] hover:underline"
            >
              View All Categories →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/collections/${cat.slug}`}
                className="px-4 py-2 rounded-sm border border-black/15 bg-white hover:bg-[#0c0c0e] hover:text-[#d4af37] transition-colors text-xs font-semibold uppercase tracking-wider"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

