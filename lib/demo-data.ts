/**
 * BURKA WORLD — Demo Product Data & Catalog
 * Finlay Square, Chittagong, Bangladesh | Exclusive Dubai Abayas & Modest Fashion
 * All images served locally from /public/images/burkaworld/
 */

import type { ProductCardProps } from "@/components/product/product-card";

// ═══════════════════════════════════════════
// Asset image paths (local, /public/images/burkaworld/)
// ═══════════════════════════════════════════
export const ASSETS = {
  logo: "/images/burkaworld/logo.jpg",
  banner: "/images/burkaworld/showroom.jpg",
  showroom: "/images/burkaworld/showroom.jpg",
  heroImage: "/images/burkaworld/royal-blue-zari.jpg",
  royalBlueZari: "/images/burkaworld/royal-blue-zari.jpg",
  metallicLilac: "/images/burkaworld/metallic-lilac-shimmer.jpg",
  cherryBlossomKoti: "/images/burkaworld/cherry-blossom-koti.jpg",
  goldStoneZip: "/images/burkaworld/gold-stone-zip.jpg",
  peachGeometric: "/images/burkaworld/peach-geometric.jpg",
  dustyPeach: "/images/burkaworld/dusty-peach-shimmer.jpg",
  iceBlue: "/images/burkaworld/ice-blue-shimmer.jpg",
  slateBlueFloral: "/images/burkaworld/slate-blue-floral.jpg",
  lavenderPurple: "/images/burkaworld/lavender-purple-shimmer.jpg",
  kidsKurti: "/images/burkaworld/kids-kurti.jpg",
  // Backward compatibility alias keys
  img1: "/images/burkaworld/royal-blue-zari.jpg",
  img2: "/images/burkaworld/metallic-lilac-shimmer.jpg",
  img3: "/images/burkaworld/cherry-blossom-koti.jpg",
  img4: "/images/burkaworld/gold-stone-zip.jpg",
  img5: "/images/burkaworld/peach-geometric.jpg",
  img6: "/images/burkaworld/dusty-peach-shimmer.jpg",
  img7: "/images/burkaworld/ice-blue-shimmer.jpg",
  img8: "/images/burkaworld/slate-blue-floral.jpg",
  img9: "/images/burkaworld/lavender-purple-shimmer.jpg",
  img10: "/images/burkaworld/kids-kurti.jpg",
  img11: "/images/burkaworld/royal-blue-zari.jpg",
  img12: "/images/burkaworld/metallic-lilac-shimmer.jpg",
  img13: "/images/burkaworld/cherry-blossom-koti.jpg",
  img14: "/images/burkaworld/dusty-peach-shimmer.jpg",
  img15: "/images/burkaworld/ice-blue-shimmer.jpg",
  img16: "/images/burkaworld/showroom.jpg",
  img17: "/images/burkaworld/lavender-purple-shimmer.jpg",
};

// ═══════════════════════════════════════════
// Product Categories — BURKA WORLD
// ═══════════════════════════════════════════
export const CATEGORIES = [
  {
    name: "Dubai Cherry Abayas",
    slug: "dubai-cherry-abayas",
    description: "দুবাই চেরি ফেব্রিক্সে তৈরি প্রিমিয়াম ক্যাজুয়াল ও এলিগ্যান্ট আবায়া কালেকশন।",
    image: ASSETS.slateBlueFloral,
    productCount: 4,
  },
  {
    name: "Shimmer Silk Luxury",
    slug: "shimmer-silk-luxury",
    description: "শিমার সিল্কের ওপর সুনিপুণ মুক্তা ও কারচুপি কাজের এক্সক্লুসিভ পার্টি আবায়া।",
    image: ASSETS.metallicLilac,
    productCount: 4,
  },
  {
    name: "Koti & Kimono Abayas",
    slug: "koti-kimono-abayas",
    description: "আধুনিক কটি ও কিমোনো কাটের ফ্লোরাল এমব্রয়ডারি ডাবল লেয়ার আবায়া।",
    image: ASSETS.cherryBlossomKoti,
    productCount: 3,
  },
  {
    name: "Zari & Karchupi Party Wear",
    slug: "zari-karchupi-party-wear",
    description: "রয়্যাল ব্লু ও গোল্ডেন জরির ভারী কারচুপি হ্যান্ডওয়ার্ক পার্টি আবায়া।",
    image: ASSETS.royalBlueZari,
    productCount: 3,
  },
  {
    name: "Front-Zip Geometric Abayas",
    slug: "geometric-zip-abayas",
    description: "গ্রিক কি ও জ্যামিতিক নকশার প্রিমিয়াম ফ্রন্ট-জিপ ও স্টোন ওয়ার্ক আবায়া।",
    image: ASSETS.goldStoneZip,
    productCount: 3,
  },
  {
    name: "Kids & Girls Modest Kurtis",
    slug: "kids-girls-modest-kurtis",
    description: "ছোটদের জন্য আরামদায়ক সুতি ও লিনেন কাপড়ের কিউট ফ্লোরাল কুর্তি ড্রেস।",
    image: ASSETS.kidsKurti,
    productCount: 2,
  },
];

// ═══════════════════════════════════════════
// Collections — Featured Curations
// ═══════════════════════════════════════════
export const FEATURED_COLLECTIONS = [
  {
    id: "col-dubai-cherry-2026",
    title: "Dubai Luxury Cherry Edition",
    slug: "dubai-cherry-abayas",
    subtitle: "অরিজিনাল দুবাই চেরি কাপড়ের ক্লাসিক ব্ল্যাক ও পেস্টেল ডিজাইনার আবায়া",
    image: ASSETS.royalBlueZari,
    itemCount: 6,
  },
  {
    id: "col-shimmer-silk",
    title: "Royal Shimmer Silk Party Pret",
    slug: "shimmer-silk-luxury",
    subtitle: "পার্টি ও রিসেপশনের জন্য মুক্তা ও গোল্ডেন জড়ির এক্সক্লুসিভ শিমার সিল্ক কালেকশন",
    image: ASSETS.metallicLilac,
    itemCount: 5,
  },
  {
    id: "col-koti-kimono",
    title: "Modern Koti & Overlay Abayas",
    slug: "koti-kimono-abayas",
    subtitle: "লেয়ারড কটি ও ট্রিম ডিজাইনের ট্রেন্ডি মডার্ন আবায়া ও বোরকা",
    image: ASSETS.cherryBlossomKoti,
    itemCount: 4,
  },
];

// ═══════════════════════════════════════════
// All Products — BURKA WORLD Catalog
// ═══════════════════════════════════════════
export const ALL_PRODUCTS: ProductCardProps[] = [
  // --- ZARI & KARCHUPI ---
  {
    id: "bw-001",
    name: "Royal Blue & Gold Zari Karchupi Dubai Abaya",
    slug: "royal-blue-gold-zari-karchupi-abaya",
    price: 3850,
    compareAtPrice: 4500,
    image: ASSETS.royalBlueZari,
    category: "Zari & Karchupi Party Wear",
    isNew: true,
  },
  // --- SHIMMER SILK LUXURY ---
  {
    id: "bw-002",
    name: "Metallic Lilac Shimmer Silk Pearl Work Abaya",
    slug: "metallic-lilac-shimmer-silk-pearl-abaya",
    price: 4200,
    compareAtPrice: 4800,
    image: ASSETS.metallicLilac,
    category: "Shimmer Silk Luxury",
    isNew: true,
  },
  {
    id: "bw-006",
    name: "Dusty Peach Shimmer Silk Handwork Abaya",
    slug: "dusty-peach-shimmer-silk-handwork-abaya",
    price: 3950,
    compareAtPrice: 4600,
    image: ASSETS.dustyPeach,
    category: "Shimmer Silk Luxury",
    isNew: true,
  },
  {
    id: "bw-007",
    name: "Pastel Ice Blue Shimmer Silk Floral Abaya",
    slug: "pastel-ice-blue-shimmer-silk-floral-abaya",
    price: 4100,
    compareAtPrice: 4700,
    image: ASSETS.iceBlue,
    category: "Shimmer Silk Luxury",
  },
  {
    id: "bw-009",
    name: "Lavender Purple Shimmer Silk Royal Abaya",
    slug: "lavender-purple-shimmer-silk-royal-abaya",
    price: 4250,
    compareAtPrice: 4900,
    image: ASSETS.lavenderPurple,
    category: "Shimmer Silk Luxury",
  },
  // --- KOTI & KIMONO ---
  {
    id: "bw-003",
    name: "Cherry Blossom Embroidered Koti Style Abaya",
    slug: "cherry-blossom-embroidered-koti-abaya",
    price: 3450,
    compareAtPrice: 4000,
    image: ASSETS.cherryBlossomKoti,
    category: "Koti & Kimono Abayas",
    isNew: true,
  },
  // --- GEOMETRIC ZIP ---
  {
    id: "bw-004",
    name: "Champagne Gold Stone Geometric Zip Abaya",
    slug: "champagne-gold-stone-zip-abaya",
    price: 3200,
    compareAtPrice: 3800,
    image: ASSETS.goldStoneZip,
    category: "Front-Zip Geometric Abayas",
    isNew: true,
  },
  {
    id: "bw-005",
    name: "Peach Greek Geometric Front-Zip Dubai Abaya",
    slug: "peach-greek-geometric-front-zip-dubai-abaya",
    price: 2950,
    compareAtPrice: 3500,
    image: ASSETS.peachGeometric,
    category: "Front-Zip Geometric Abayas",
  },
  // --- DUBAI CHERRY ---
  {
    id: "bw-008",
    name: "Slate Blue Floral Embroidered Dubai Cherry Abaya",
    slug: "slate-blue-floral-dubai-cherry-abaya",
    price: 3150,
    compareAtPrice: 3650,
    image: ASSETS.slateBlueFloral,
    category: "Dubai Cherry Abayas",
  },
  // --- KIDS MODEST WEAR ---
  {
    id: "bw-010",
    name: "Kids Pastel Mint Floral Lace Kurti Dress",
    slug: "kids-pastel-mint-floral-lace-kurti-dress",
    price: 1650,
    compareAtPrice: 1950,
    image: ASSETS.kidsKurti,
    category: "Kids & Girls Modest Kurtis",
    isNew: true,
  },
];

// ═══════════════════════════════════════════
// Filtered Helper Collections
// ═══════════════════════════════════════════
export const NEW_ARRIVALS = ALL_PRODUCTS.filter((p) => p.isNew);
export const FEATURED_PRODUCTS = ALL_PRODUCTS.slice(0, 8);
export const DUBAI_CHERRY_PRODUCTS = ALL_PRODUCTS.filter((p) => p.category === "Dubai Cherry Abayas" || p.category === "Front-Zip Geometric Abayas");
export const SHIMMER_SILK_PRODUCTS = ALL_PRODUCTS.filter((p) => p.category === "Shimmer Silk Luxury");
export const KOTI_PRODUCTS = ALL_PRODUCTS.filter((p) => p.category === "Koti & Kimono Abayas");
export const PARTY_PRODUCTS = ALL_PRODUCTS.filter((p) => p.category === "Zari & Karchupi Party Wear" || p.category === "Shimmer Silk Luxury");

// Backward compatibility exports for old category slugs
export const ORGANZA_PRODUCTS = SHIMMER_SILK_PRODUCTS;
export const CHIFFON_PRODUCTS = DUBAI_CHERRY_PRODUCTS;
export const LAWN_PRODUCTS = KOTI_PRODUCTS;
export const BRIDAL_PRODUCTS = PARTY_PRODUCTS;

// Helper to filter by category slug
export function getProductsByCategory(slug: string): ProductCardProps[] {
  switch (slug) {
    case "dubai-cherry-abayas":
    case "chiffon-embroidered-edition":
      return DUBAI_CHERRY_PRODUCTS;
    case "shimmer-silk-luxury":
    case "organza-luxury-suits":
      return SHIMMER_SILK_PRODUCTS;
    case "koti-kimono-abayas":
    case "premium-lawn-3piece":
      return KOTI_PRODUCTS;
    case "zari-karchupi-party-wear":
    case "festive-party-wear":
    case "bridal-special-collection":
    case "velvet-silk-pret":
      return PARTY_PRODUCTS;
    case "geometric-zip-abayas":
      return ALL_PRODUCTS.filter((p) => p.category === "Front-Zip Geometric Abayas");
    case "kids-girls-modest-kurtis":
      return ALL_PRODUCTS.filter((p) => p.category === "Kids & Girls Modest Kurtis");
    case "new-arrivals":
      return NEW_ARRIVALS;
    case "featured":
      return FEATURED_PRODUCTS;
    default:
      return ALL_PRODUCTS;
  }
}

