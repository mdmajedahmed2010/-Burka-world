/* eslint-disable */
"use client";

/**
 * BURKA WORLD — Home UI Orchestrator
 * Finlay Square, Chittagong, Bangladesh | Exclusive Dubai Abayas & Modest Luxury
 * All images served locally from /public/images/burkaworld/
 */

import { HeroSlider, type HeroSlide } from "@/components/home/hero-slider";
import { TrustBadges } from "@/components/home/trust-badges";
import { CategoryGrid, type CategoryItem } from "@/components/home/category-grid";
import { NewArrivalsGrid, type ArrivalsProduct } from "@/components/home/new-arrivals-grid";
import { LookbookSection, type LookbookLook } from "@/components/home/lookbook-section";
import { CollectionsShowcase, type CollectionShowcaseItem } from "@/components/home/collections-showcase";
import { TestimonialsCarousel, type Testimonial } from "@/components/home/testimonials-carousel";
import { EditorialSection } from "@/components/home/editorial-section";
import { ASSETS } from "@/lib/demo-data";

/* ──────────────── Static Data — BURKA WORLD ──────────────── */

// Hero slides featuring local brand images
const heroSlides: HeroSlide[] = [
  {
    image: ASSETS.showroom,
    title: "BURKA WORLD LUXURY DUBAI ABAYAS",
    subtitle:
      "চট্টগ্রাম ফিনলে স্কয়ার শোরুমে প্রিমিয়াম দুবাই চেরি, শিমার সিল্ক ও এক্সক্লুসিভ ডিজাইনার আবায়া কালেকশন।",
    link: "/collections/dubai-cherry-abayas",
    overline: "FINLAY SQUARE SHOWROOM",
    color: "from-black/80",
  },
  {
    image: ASSETS.royalBlueZari,
    title: "ROYAL ZARI & KARCHUPI PARTY WEAR",
    subtitle:
      "রয়েল ব্লু ও এন্টিক গোল্ডেন জরির নিখুঁত কারচুপি কাজ। ক্যাশ অন ডেলিভারিতে সারাদেশে পৌঁছে দিচ্ছি।",
    link: "/collections/zari-karchupi-party-wear",
    overline: "EXCLUSIVE PARTY PRET",
    color: "from-[#0c0c0e]/80",
  },
  {
    image: ASSETS.metallicLilac,
    title: "ROYAL SHIMMER SILK LUXURY",
    subtitle:
      "পার্টি ও রিসেপশনের জন্য মুক্তা ও জড়ির সমন্বয়ে তৈরি প্রিমিয়াম মেটালিক শিমার সিল্ক আবায়া কালেকশন।",
    link: "/collections/shimmer-silk-luxury",
    overline: "SHIMMER SILK EDIT",
    color: "from-[#1a080c]/80",
  },
  {
    image: ASSETS.cherryBlossomKoti,
    title: "CHERRY BLOSSOM KOTI STYLE ABAYA",
    subtitle:
      "আধুনিক ফ্লোরাল এমব্রয়ডারি ডাবল লেয়ার কটি স্টাইল — শালীনতা, আরাম ও এলিগেন্স একসাথে।",
    link: "/collections/koti-kimono-abayas",
    overline: "KOTI & KIMONO",
    color: "from-[#121214]/80",
  },
];

// Verified Customer Reviews
const testimonials: Testimonial[] = [
  {
    quote:
      "BURKA WORLD ফিনলে স্কয়ার শপ থেকে শিমার সিল্কের পার্পল আবায়াটা নিয়েছি। কাপড়ের কোয়ালিটি এবং মুক্তার কারচুপি কাজ অসাধারণ! চট্টগ্রামেই ১ দিনে ডেলিভারি পেয়েছি।",
    author: "Sumaiya Akter",
    designation: "Verified Buyer — Nasirabad, Chattogram",
    stars: 5,
  },
  {
    quote:
      "দুবাই চেরি ফেব্রিকটা একদম অরিজিনাল এবং পরতে ভীষণ আরামদায়ক। ফেসবুক ইনবক্সে অর্ডার করার পর খুব দ্রুত ডেলিভারি পেয়েছি। ডেলিভারি ম্যানের সামনে দেখে নেওয়ার সুবিধাও ছিল।",
    author: "Farzana Yesmin",
    designation: "Verified Buyer — GEC Circle, Chattogram",
    stars: 5,
  },
  {
    quote:
      "রয়েল ব্লু জারি আবায়াটা বিয়েতে পরেছি, সবাই প্রশংসা করেছে। ছবির চেয়ে বাস্তবে আরও সুন্দর। ১০০% ট্রাস্টেড পেইজ ও আসল কোয়ালিটি!",
    author: "Nusrat Jahan",
    designation: "Verified Buyer — Dhanmondi, Dhaka",
    stars: 5,
  },
  {
    quote:
      "ছোট মেয়ের জন্য যে মিন্ট কালার ফ্লোরাল কুর্তিটা নিয়েছিলাম সেটার ফেব্রিক চমৎকার সফট। পুরো পরিবারই সন্তুষ্ট। সবাইকে রেকমেন্ড করছি।",
    author: "Sadia Islam",
    designation: "Verified Buyer — Sylhet",
    stars: 5,
  },
];

/* ──────────────── Main Component ──────────────── */

export function HomeUI({
  dbProducts,
  dbCategories,
}: {
  dbProducts: any[];
  dbCategories: any[];
}) {
  // Local asset images for categories
  const localCategoryImages: string[] = [
    ASSETS.slateBlueFloral,
    ASSETS.metallicLilac,
    ASSETS.cherryBlossomKoti,
    ASSETS.royalBlueZari,
    ASSETS.goldStoneZip,
    ASSETS.kidsKurti,
  ];

  /* ── Map DB categories OR use BURKA WORLD defaults ── */
  const defaultCategories: CategoryItem[] = [
    {
      name: "Dubai Cherry Abayas",
      slug: "dubai-cherry-abayas",
      productCount: 4,
      image: ASSETS.slateBlueFloral,
    },
    {
      name: "Shimmer Silk Luxury",
      slug: "shimmer-silk-luxury",
      productCount: 4,
      image: ASSETS.metallicLilac,
    },
    {
      name: "Koti & Kimono Abayas",
      slug: "koti-kimono-abayas",
      productCount: 3,
      image: ASSETS.cherryBlossomKoti,
    },
    {
      name: "Zari & Karchupi Party Wear",
      slug: "zari-karchupi-party-wear",
      productCount: 3,
      image: ASSETS.royalBlueZari,
    },
    {
      name: "Front-Zip Geometric Abayas",
      slug: "geometric-zip-abayas",
      productCount: 3,
      image: ASSETS.goldStoneZip,
    },
    {
      name: "Kids & Girls Modest Kurtis",
      slug: "kids-girls-modest-kurtis",
      productCount: 2,
      image: ASSETS.kidsKurti,
    },
  ];

  const mappedCategories: CategoryItem[] =
    dbCategories && dbCategories.length > 0
      ? dbCategories.map((c: any, i: number) => ({
          name: c.name,
          slug: c.slug,
          productCount: c._count?.products ?? 0,
          image: c.image || localCategoryImages[i % localCategoryImages.length],
        }))
      : defaultCategories;

  /* ── Map DB products OR use BURKA WORLD defaults ── */
  const defaultProducts: ArrivalsProduct[] = [
    {
      id: "bw-p1",
      name: "Royal Blue & Gold Zari Karchupi Dubai Abaya",
      category: "Zari & Karchupi Party Wear",
      price: 3850,
      compareAtPrice: 4500,
      image: ASSETS.royalBlueZari,
      slug: "royal-blue-gold-zari-karchupi-abaya",
      tag: "BESTSELLER",
    },
    {
      id: "bw-p2",
      name: "Metallic Lilac Shimmer Silk Pearl Work Abaya",
      category: "Shimmer Silk Luxury",
      price: 4200,
      compareAtPrice: 4800,
      image: ASSETS.metallicLilac,
      slug: "metallic-lilac-shimmer-silk-pearl-abaya",
      tag: "NEW",
    },
    {
      id: "bw-p3",
      name: "Cherry Blossom Embroidered Koti Style Abaya",
      category: "Koti & Kimono Abayas",
      price: 3450,
      compareAtPrice: 4000,
      image: ASSETS.cherryBlossomKoti,
      slug: "cherry-blossom-embroidered-koti-abaya",
      tag: "EXCLUSIVE",
    },
    {
      id: "bw-p4",
      name: "Champagne Gold Stone Geometric Zip Abaya",
      category: "Front-Zip Geometric Abayas",
      price: 3200,
      compareAtPrice: 3800,
      image: ASSETS.goldStoneZip,
      slug: "champagne-gold-stone-zip-abaya",
      tag: "MODERN",
    },
    {
      id: "bw-p5",
      name: "Dusty Peach Shimmer Silk Handwork Abaya",
      category: "Shimmer Silk Luxury",
      price: 3950,
      compareAtPrice: 4600,
      image: ASSETS.dustyPeach,
      slug: "dusty-peach-shimmer-silk-handwork-abaya",
      tag: "PARTY WEAR",
    },
    {
      id: "bw-p6",
      name: "Pastel Ice Blue Shimmer Silk Floral Abaya",
      category: "Shimmer Silk Luxury",
      price: 4100,
      compareAtPrice: 4700,
      image: ASSETS.iceBlue,
      slug: "pastel-ice-blue-shimmer-silk-floral-abaya",
      tag: "EID SPECIAL",
    },
    {
      id: "bw-p7",
      name: "Slate Blue Floral Embroidered Dubai Cherry Abaya",
      category: "Dubai Cherry Abayas",
      price: 3150,
      compareAtPrice: 3650,
      image: ASSETS.slateBlueFloral,
      slug: "slate-blue-floral-dubai-cherry-abaya",
      tag: "CASUAL",
    },
    {
      id: "bw-p8",
      name: "Lavender Purple Shimmer Silk Royal Abaya",
      category: "Shimmer Silk Luxury",
      price: 4250,
      compareAtPrice: 4900,
      image: ASSETS.lavenderPurple,
      slug: "lavender-purple-shimmer-silk-royal-abaya",
      tag: "LUXURY",
    },
  ];

  const mappedProducts: ArrivalsProduct[] =
    dbProducts && dbProducts.length > 0
      ? dbProducts.map((p: any) => {
          const img =
            p.variants?.[0]?.images?.[0] || ASSETS.royalBlueZari;
          const pPrice = Number(p.variants?.[0]?.price ?? p.basePrice);
          return {
            id: p.id,
            name: p.name,
            category: p.category?.name || "Dubai Abaya",
            price: pPrice,
            compareAtPrice: Math.round(pPrice * 1.15),
            image: img,
            slug: p.slug,
          };
        })
      : defaultProducts;

  /* ── Lookbook section ── */
  const lookbookLooks: LookbookLook[] = [
    {
      id: "lb-1",
      image: ASSETS.royalBlueZari,
      title: "Royal Zari Karchupi Abaya",
      subtitle: "Royal Blue & Gold Zari Dubai Abaya",
      slug: "royal-blue-gold-zari-karchupi-abaya",
      price: 3850,
      tag: "PARTY EDIT",
    },
    {
      id: "lb-2",
      image: ASSETS.metallicLilac,
      title: "Metallic Shimmer Silk Edition",
      subtitle: "Metallic Lilac Pearl Work Abaya",
      slug: "metallic-lilac-shimmer-silk-pearl-abaya",
      price: 4200,
      tag: "LUXURY EDITION",
    },
    {
      id: "lb-3",
      image: ASSETS.cherryBlossomKoti,
      title: "Cherry Blossom 2-Piece Koti",
      subtitle: "Floral Embroidered Koti Style Abaya",
      slug: "cherry-blossom-embroidered-koti-abaya",
      price: 3450,
      tag: "KOTI STYLE",
    },
  ];

  /* ── Collections showcase ── */
  const allCollections: CollectionShowcaseItem[] = [
    {
      title: "Dubai Cherry Abayas",
      image: ASSETS.slateBlueFloral,
      href: "/collections/dubai-cherry-abayas",
      tag: "DUBAI IMPORTED",
    },
    {
      title: "Shimmer Silk Luxury",
      image: ASSETS.metallicLilac,
      href: "/collections/shimmer-silk-luxury",
      tag: "PEARL & ZARI",
    },
    {
      title: "Koti & Kimono Abayas",
      image: ASSETS.cherryBlossomKoti,
      href: "/collections/koti-kimono-abayas",
      tag: "2-PIECE LAYERED",
    },
    {
      title: "Zari & Karchupi Party Wear",
      image: ASSETS.royalBlueZari,
      href: "/collections/zari-karchupi-party-wear",
      tag: "PARTY & RECEPTION",
    },
    {
      title: "Front-Zip Geometric Abayas",
      image: ASSETS.goldStoneZip,
      href: "/collections/geometric-zip-abayas",
      tag: "MODERN CASUAL",
    },
    {
      title: "Kids & Girls Modest Kurtis",
      image: ASSETS.kidsKurti,
      href: "/collections/kids-girls-modest-kurtis",
      tag: "KIDS SPECIAL",
    },
  ];

  return (
    <div className="flex flex-col bg-[#fdfbf7] overflow-hidden">
      {/* 1. HERO — Eager loaded */}
      <HeroSlider slides={heroSlides} />

      {/* 2. TRUST BADGES — Lightweight */}
      <TrustBadges />

      {/* 3. CATEGORY GRID */}
      <CategoryGrid categories={mappedCategories} />

      {/* 4. NEW ARRIVALS */}
      <NewArrivalsGrid products={mappedProducts} />

      {/* 5. LOOKBOOK */}
      <LookbookSection looks={lookbookLooks} />

      {/* 6. ALL COLLECTIONS */}
      <CollectionsShowcase collections={allCollections} />

      {/* 7. TESTIMONIALS */}
      <TestimonialsCarousel testimonials={testimonials} />

      {/* 8. EDITORIAL / BRAND STORY */}
      <EditorialSection />
    </div>
  );
}

